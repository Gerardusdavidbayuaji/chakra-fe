import { Navigate, Outlet, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import ErrorState from "@/components/feedback/ErrorState";
import PageLoader from "@/components/feedback/PageLoader";
import { useAuth } from "@/utils/states";
import { useIdleLogout } from "@/utils/hooks/auth/use-idle-logout";
import { HOME_PATH_BY_ROLE, type UserRole } from "@/utils/apis/users";

type propsProtectedRoute = {
  /** Role yang boleh membuka rute ini; role lain diarahkan ke halaman awalnya sendiri. */
  allowedRole: UserRole;
};

const ProtectedRoute = (props: propsProtectedRoute) => {
  const { allowedRole } = props;
  const { status, user, error, refetchUser, signOut } = useAuth();
  const location = useLocation();

  useIdleLogout(status === "authenticated", signOut);

  if (status === "loading") return <PageLoader />;

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }

  if (status === "error" || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted p-4">
        <ErrorState
          title="Gagal memuat akun Anda"
          description={error?.message ?? "Terjadi kesalahan."}
          onRetry={refetchUser}
          secondaryAction={
            <Button variant="secondary" onClick={() => void signOut()}>
              Keluar
            </Button>
          }
          className="rounded-xl border bg-white"
        />
      </div>
    );
  }

  if (user.role !== allowedRole) return <Navigate to={HOME_PATH_BY_ROLE[user.role]} replace />;

  return <Outlet />;
};

export default ProtectedRoute;
