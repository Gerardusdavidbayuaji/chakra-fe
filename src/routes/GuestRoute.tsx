import { Navigate, Outlet, useLocation } from "react-router-dom";

import PageLoader from "@/components/feedback/PageLoader";
import { useAuth } from "@/utils/states";
import { HOME_PATH_BY_ROLE, type UserRole } from "@/utils/apis/users";

/** Halaman asal (dari ProtectedRoute) dipakai hanya bila masih dalam area role tersebut. */
const resolveRedirectPath = (role: UserRole, from: string | undefined) => {
  if (!from) return HOME_PATH_BY_ROLE[role];
  const isAdminArea = from === "/admin" || from.startsWith("/admin/");
  return isAdminArea === (role === "Admin") ? from : HOME_PATH_BY_ROLE[role];
};

/** Untuk halaman login: user yang sudah login langsung diarahkan keluar dari halaman ini. */
const GuestRoute = () => {
  const { status, user, isSigningIn } = useAuth();
  const location = useLocation();

  if (status === "authenticated" && user) {
    const from = (location.state as { from?: string } | null)?.from;
    return <Navigate to={resolveRedirectPath(user.role, from)} replace />;
  }

  // Selama signIn() berjalan form tetap terpasang agar status tombol & pesan error tidak hilang
  if (status === "loading" && !isSigningIn) return <PageLoader />;

  return <Outlet />;
};

export default GuestRoute;
