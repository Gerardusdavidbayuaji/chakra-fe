import type { RouteObject } from "react-router-dom";

import BelumTeralokasi from "@/pages/admin/BelumTeralokasi";
import BuatPremi from "@/pages/admin/BuatPremi";
import DaftarPremi from "@/pages/admin/DaftarPremi";
import DetailPremi from "@/pages/admin/DetailPremi";
import Pengguna from "@/pages/admin/Pengguna";
import Ringkasan from "@/pages/admin/Ringkasan";
import ProtectedRoute from "@/routes/ProtectedRoute";

export default [
  {
    element: <ProtectedRoute allowedRole="Admin" />,
    children: [
      { path: "/admin", element: <Ringkasan /> },
      { path: "/admin/premi", element: <DaftarPremi /> },
      { path: "/admin/premi/baru", element: <BuatPremi /> },
      { path: "/admin/premi/:id", element: <DetailPremi /> },
      { path: "/admin/belum-teralokasi", element: <BelumTeralokasi /> },
      { path: "/admin/pengguna", element: <Pengguna /> },
    ],
  },
] satisfies RouteObject[];
