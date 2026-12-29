import type { RouteObject } from "react-router-dom";

import UnallocatedPaymentsPage from "@/pages/admin/UnallocatedPayments";
import CreatePremiumPage from "@/pages/admin/CreatePremium";
import PremiumListPage from "@/pages/admin/PremiumList";
import AdminPremiumDetailPage from "@/pages/admin/PremiumDetail";
import UsersPage from "@/pages/admin/Users";
import AdminOverviewPage from "@/pages/admin/AdminOverview";
import ProtectedRoute from "@/routes/ProtectedRoute";

export default [
  {
    element: <ProtectedRoute allowedRole="Admin" />,
    children: [
      { path: "/admin", element: <AdminOverviewPage /> },
      { path: "/admin/premiums", element: <PremiumListPage /> },
      { path: "/admin/premiums/new", element: <CreatePremiumPage /> },
      { path: "/admin/premiums/:id", element: <AdminPremiumDetailPage /> },
      { path: "/admin/unallocated-payments", element: <UnallocatedPaymentsPage /> },
      { path: "/admin/users", element: <UsersPage /> },
    ],
  },
] satisfies RouteObject[];
