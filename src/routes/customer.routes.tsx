import type { RouteObject } from "react-router-dom";

import Beranda from "@/pages/customer/Beranda";
import DetailPremi from "@/pages/customer/DetailPremi";
import PremiSaya from "@/pages/customer/PremiSaya";
import Telegram from "@/pages/customer/Telegram";
import ProtectedRoute from "@/routes/ProtectedRoute";

export default [
  {
    element: <ProtectedRoute allowedRole="User" />,
    children: [
      { path: "/", element: <Beranda /> },
      { path: "/premi", element: <PremiSaya /> },
      { path: "/premi/:id", element: <DetailPremi /> },
      { path: "/telegram", element: <Telegram /> },
    ],
  },
] satisfies RouteObject[];
