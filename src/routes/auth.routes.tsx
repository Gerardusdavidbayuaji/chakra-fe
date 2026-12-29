import type { RouteObject } from "react-router-dom";

import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import LoginPage from "@/pages/auth/LoginPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";
import SessionExpiredPage from "@/pages/auth/SessionExpiredPage";
import GuestRoute from "@/routes/GuestRoute";
import { RESET_PASSWORD_PATH } from "@/pages/auth/helpers";

// Pratinjau state layar hanya untuk pengembangan; import dinamis ikut terbuang di build production
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [{ path: "/screen-states", lazy: async () => ({ Component: (await import("@/pages/auth/ScreenStatesPage")).default }) }]
  : [];

export default [
  {
    element: <GuestRoute />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/forgot-password", element: <ForgotPasswordPage /> },
    ],
  },
  // Di luar GuestRoute: link pemulihan membuat sesi login, halaman ini tetap harus tampil
  { path: RESET_PASSWORD_PATH, element: <ResetPasswordPage /> },
  { path: "/session-expired", element: <SessionExpiredPage /> },
  ...devRoutes,
] satisfies RouteObject[];
