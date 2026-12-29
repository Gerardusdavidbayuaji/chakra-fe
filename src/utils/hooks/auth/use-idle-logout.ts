import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { IDLE_TIMEOUT_MS, lastActivityAt, markActivity, sessionExpiredUrl } from "@/utils/config";

const ACTIVITY_EVENTS = ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"] as const;
/** Tulis ke localStorage paling sering sekali per interval ini. */
const WRITE_THROTTLE_MS = 15 * 1000;
const CHECK_INTERVAL_MS = 30 * 1000;

/**
 * Logout otomatis setelah IDLE_TIMEOUT_MS tanpa aktivitas (dibagi lintas tab lewat localStorage).
 * Juga berlaku saat aplikasi dibuka kembali setelah lama ditinggal dengan sesi Supabase yang masih tersimpan.
 */
export const useIdleLogout = (enabled: boolean, onExpire: () => Promise<void>) => {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.pathname + location.search;

  useEffect(() => {
    if (!enabled) return;

    let lastWrite = 0;
    let expired = false;

    const handleActivity = () => {
      const now = Date.now();
      if (now - lastWrite < WRITE_THROTTLE_MS) return;
      lastWrite = now;
      markActivity();
    };

    const check = () => {
      if (expired) return;
      // Sesi lama tanpa catatan aktivitas (mis. login sebelum fitur ini ada): mulai hitung dari sekarang
      if (lastActivityAt() === 0) {
        markActivity();
        return;
      }
      if (Date.now() - lastActivityAt() < IDLE_TIMEOUT_MS) return;
      expired = true;
      // Pindah dulu ke halaman publik agar ProtectedRoute tidak mengarahkan ke /login saat sesi hilang
      navigate(sessionExpiredUrl("idle", from), { replace: true });
      void onExpire();
    };

    check();
    ACTIVITY_EVENTS.forEach((e) => window.addEventListener(e, handleActivity, { passive: true }));
    document.addEventListener("visibilitychange", check);
    const timer = window.setInterval(check, CHECK_INTERVAL_MS);

    return () => {
      ACTIVITY_EVENTS.forEach((e) => window.removeEventListener(e, handleActivity));
      document.removeEventListener("visibilitychange", check);
      window.clearInterval(timer);
    };
  }, [enabled, from, navigate, onExpire]);
};
