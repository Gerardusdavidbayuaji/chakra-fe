import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router-dom";

import ComponentsPreview from "@/pages/ComponentsPreview";
import NotFound from "@/pages/not-found";

// Setiap fitur mendaftarkan rutenya sendiri di src/routes/<nama>.routes.tsx
// (export default RouteObject[]), sehingga branch fitur tidak saling bentrok.
const modules = import.meta.glob<{ default: RouteObject[] }>("./*.routes.tsx", { eager: true });
const featureRoutes = Object.values(modules).flatMap((m) => m.default);

export default function Router() {
  const router = createBrowserRouter([
    ...featureRoutes,
    { path: "/komponen", element: <ComponentsPreview /> },
    { path: "*", element: <NotFound /> },
  ]);

  return <RouterProvider router={router} />;
}
