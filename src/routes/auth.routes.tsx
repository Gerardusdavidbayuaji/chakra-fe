import type { RouteObject } from "react-router-dom";

import LoginPage from "@/pages/auth/LoginPage";
import NotFoundCustomerPage from "@/pages/auth/NotFoundCustomerPage";
import ScreenStatesPage from "@/pages/auth/ScreenStatesPage";
import SessionExpiredPage from "@/pages/auth/SessionExpiredPage";

export default [
  { path: "/login", element: <LoginPage /> },
  { path: "/sesi-berakhir", element: <SessionExpiredPage /> },
  { path: "/halaman-tidak-ditemukan", element: <NotFoundCustomerPage /> },
  { path: "/status-layar", element: <ScreenStatesPage /> },
] satisfies RouteObject[];
