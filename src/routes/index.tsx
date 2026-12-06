import { createBrowserRouter, RouterProvider } from "react-router-dom";

import ComponentsPreview from "@/pages/ComponentsPreview";
import NotFound from "@/pages/not-found";
import Home from "@/pages";

export default function Router() {
  const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/komponen", element: <ComponentsPreview /> },
    { path: "*", element: <NotFound /> },
  ]);

  return <RouterProvider router={router} />;
}