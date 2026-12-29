import { Info, Lock } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { IDLE_TIMEOUT_MINUTES, isSafeRedirectPath } from "@/utils/config";

/** Latar belakang aplikasi yang disamarkan di balik dialog (dekoratif). */
const GhostApp = () => {
  return (
    <div aria-hidden className="flex min-h-screen bg-muted">
      <div className="hidden w-64 shrink-0 flex-col gap-5 border-r bg-white px-3 py-5 lg:flex">
        <div className="h-[34px] w-[120px] rounded-md bg-[#EAEFF7]" />
        <div className="h-[200px] rounded-xl bg-muted" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="h-[72px] border-b bg-white" />
        <div className="flex gap-6 px-4 py-7 md:px-8">
          <div className="h-80 flex-[1.7] rounded-xl border bg-white" />
          <div className="hidden h-80 flex-1 rounded-xl border bg-white sm:block" />
        </div>
      </div>
    </div>
  );
};

const SessionExpiredPage = () => {
  const [params] = useSearchParams();
  const from = params.get("dari");
  const description =
    params.get("alasan") === "idle"
      ? `Demi keamanan, Anda keluar otomatis setelah ${IDLE_TIMEOUT_MINUTES} menit tidak aktif.`
      : "Sesi login Anda sudah tidak berlaku, misalnya karena kedaluwarsa atau keluar dari perangkat lain.";

  return (
    <>
      <GhostApp />
      <div className="fixed inset-0 flex items-center justify-center bg-foreground/55 p-4">
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="se-h"
          aria-describedby="se-d"
          className="flex w-full max-w-[440px] flex-col gap-[18px] rounded-xl bg-white p-7 shadow-[0_20px_48px_rgba(10,20,40,0.3)]"
        >
          <span className="flex size-12 items-center justify-center rounded-lg bg-warning text-warning-foreground">
            <Lock className="size-6" strokeWidth={1.5} aria-hidden />
          </span>
          <div className="flex flex-col gap-2">
            <h1 id="se-h" className="text-xl font-extrabold">
              Sesi Anda berakhir
            </h1>
            <p id="se-d" className="text-sm leading-[1.6] text-subtle-foreground">
              {description} Masuk lagi untuk melanjutkan
              {isSafeRedirectPath(from) ? " dari halaman terakhir Anda." : "."}
            </p>
          </div>
          <div className="flex gap-2.5 rounded-lg bg-muted p-3 text-[13px] leading-normal text-subtle-foreground">
            <Info className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} aria-hidden />
            <span>Pembayaran yang sedang diproses Midtrans tidak terpengaruh.</span>
          </div>
          <Button asChild className="min-h-12 rounded-lg text-[15px]">
            <Link to="/login" state={isSafeRedirectPath(from) ? { from } : undefined} autoFocus>
              Masuk lagi
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
};

export default SessionExpiredPage;
