import { Link, useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import MainLayout from "@/components/layout/MainLayout";
import PageLoader from "@/components/feedback/PageLoader";
import { useAuth } from "@/utils/states";
import { HOME_PATH_BY_ROLE, TOPBAR_ROLE } from "@/utils/apis/users";

type propsNotFoundContent = {
  path: string;
  homePath: string;
  homeLabel: string;
};

const NotFoundContent = (props: propsNotFoundContent) => {
  const { path, homePath, homeLabel } = props;

  return (
    <div className="flex max-w-[1100px] flex-wrap items-start gap-x-14 gap-y-6 py-6 md:px-8 md:py-[72px]">
      <span
        aria-hidden
        className="text-[96px] font-extrabold leading-[0.8] tracking-[-0.06em] text-[#DCE7FD] md:text-[160px]"
      >
        404
      </span>
      <div className="flex flex-1 basis-[300px] flex-col gap-4 pt-2">
        <h2 className="text-[28px] font-extrabold tracking-[-0.02em]">Halaman ini tidak ada</h2>
        <p className="max-w-[480px] text-[15px] leading-[1.6] text-subtle-foreground">
          Alamat{" "}
          <code className="break-all rounded-sm bg-[#E9EEF7] px-1.5 py-0.5 text-[13px] text-foreground">{path}</code>{" "}
          tidak ditemukan. Periksa lagi alamatnya, atau kembali ke halaman utama.
        </p>
        <div className="mt-2">
          <Button asChild className="min-h-12 rounded-lg px-5 text-[15px]">
            <Link to={homePath}>{homeLabel}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

/** Halaman 404 untuk semua alamat yang tidak terdaftar; memakai layout aplikasi bila user sudah login. */
const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { status, user, signOut } = useAuth();

  if (status === "loading") return <PageLoader />;

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-muted px-4">
        <NotFoundContent path={location.pathname} homePath="/login" homeLabel="Ke halaman masuk" />
      </main>
    );
  }

  const handleLogout = async () => {
    await signOut();
    navigate("/login", { replace: true });
  };

  return (
    <MainLayout
      variant={user.role === "Admin" ? "admin" : "customer"}
      active=""
      title="Halaman tidak ditemukan"
      user={{ name: user.name, email: user.email, role: TOPBAR_ROLE[user.role] }}
      onLogout={() => void handleLogout()}
    >
      <NotFoundContent path={location.pathname} homePath={HOME_PATH_BY_ROLE[user.role]} homeLabel="Ke beranda" />
    </MainLayout>
  );
};

export default NotFound;
