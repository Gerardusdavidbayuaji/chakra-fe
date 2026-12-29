import type { RouteObject } from "react-router-dom";

import CustomerHomePage from "@/pages/customer/CustomerHome";
import CustomerPremiumDetailPage from "@/pages/customer/PremiumDetail";
import MyPremiumsPage from "@/pages/customer/MyPremiums";
import Telegram from "@/pages/customer/Telegram";
import ProtectedRoute from "@/routes/ProtectedRoute";

export default [
  {
    element: <ProtectedRoute allowedRole="User" />,
    children: [
      { path: "/", element: <CustomerHomePage /> },
      { path: "/premiums", element: <MyPremiumsPage /> },
      { path: "/premiums/:id", element: <CustomerPremiumDetailPage /> },
      { path: "/telegram", element: <Telegram /> },
    ],
  },
] satisfies RouteObject[];
