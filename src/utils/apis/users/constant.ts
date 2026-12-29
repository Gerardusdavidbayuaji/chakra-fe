import type { UserRole } from "./types";

export const USERS_QUERY_KEY = ["users"] as const;
export const CURRENT_USER_QUERY_KEY = ["users", "me"] as const;

/** Halaman awal setelah login, per role. */
export const HOME_PATH_BY_ROLE: Record<UserRole, string> = {
  Admin: "/admin",
  User: "/",
};

/** Role BE → role tampilan di Topbar. */
export const TOPBAR_ROLE: Record<UserRole, "admin" | "customer"> = {
  Admin: "admin",
  User: "customer",
};
