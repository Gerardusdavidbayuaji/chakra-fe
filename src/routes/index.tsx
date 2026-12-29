import { createBrowserRouter, RouterProvider, type RouteObject } from "react-router-dom";

import NotFound from "@/pages/not-found";

// Setiap fitur mendaftarkan rutenya sendiri di src/routes/<nama>.routes.tsx
// (export default RouteObject[]), sehingga branch fitur tidak saling bentrok.
const modules = import.meta.glob<{ default: RouteObject[] }>("./*.routes.tsx", { eager: true });
const featureRoutes = Object.values(modules).flatMap((m) => m.default);

// Katalog komponen hanya untuk pengembangan; import dinamis ikut terbuang di build production
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [{ path: "/components", lazy: async () => ({ Component: (await import("@/pages/ComponentsPreview")).default }) }]
  : [];

const router = createBrowserRouter([...featureRoutes, ...devRoutes, { path: "*", element: <NotFound /> }]);

export default function Router() {
  return <RouterProvider router={router} />;
}
