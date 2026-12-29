export const SESSION_EXPIRED_PATH = "/session-expired";

/** Logout otomatis setelah tidak ada aktivitas selama ini. */
export const IDLE_TIMEOUT_MINUTES = 30;
export const IDLE_TIMEOUT_MS = IDLE_TIMEOUT_MINUTES * 60 * 1000;

/** Disimpan di localStorage agar aktivitas di satu tab ikut menjaga tab lain. */
const LAST_ACTIVITY_KEY = "chakra:last-activity";

export type SessionExpiredReason = "idle" | "token";

export const markActivity = () => localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));

export const lastActivityAt = () => Number(localStorage.getItem(LAST_ACTIVITY_KEY)) || 0;

export const clearActivity = () => localStorage.removeItem(LAST_ACTIVITY_KEY);

/** Hanya path internal ("/..."), bukan "//host" atau URL absolut. */
export const isSafeRedirectPath = (path: string | null | undefined): path is string =>
  !!path && path.startsWith("/") && !path.startsWith("//");

export const sessionExpiredUrl = (reason: SessionExpiredReason, from?: string) => {
  const params = new URLSearchParams({ alasan: reason });
  if (isSafeRedirectPath(from) && from !== SESSION_EXPIRED_PATH) params.set("dari", from);
  return `${SESSION_EXPIRED_PATH}?${params.toString()}`;
};
