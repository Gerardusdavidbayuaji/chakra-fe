import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import MainLayout from "@/components/layout/MainLayout";
import { CUSTOMER_USER, MISSING_PATH } from "@/pages/auth/mockData";

/** Halaman 404 untuk nasabah yang sudah login (memakai MainLayout). */
const NotFoundCustomerPage = () => {
  const navigate = useNavigate();

  return (
    <MainLayout
      variant="customer"
      active=""
      title="Halaman tidak ditemukan"
      user={CUSTOMER_USER}
      onLogout={() => navigate("/login")}
    >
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
            <code className="rounded-sm bg-[#E9EEF7] px-1.5 py-0.5 text-[13px] text-foreground">{MISSING_PATH}</code>{" "}
            tidak ditemukan, atau premi tersebut bukan milik akun Anda.
          </p>
          <div className="mt-2 flex flex-wrap gap-2.5">
            <Button asChild className="min-h-12 rounded-lg px-5 text-[15px]">
              <Link to="/">Ke beranda</Link>
            </Button>
            <Button asChild variant="secondary" className="min-h-12 rounded-lg px-[18px] text-[15px]">
              <Link to="/premi">Lihat premi saya</Link>
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default NotFoundCustomerPage;
