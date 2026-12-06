import { createBrowserRouter, RouterProvider } from "react-router-dom";

import NotFound from "@/pages/not-found";
import Home from "@/pages";

export default function Router() {
  const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "*", element: <NotFound /> },
  ]);

  return <RouterProvider router={router} />;
}
