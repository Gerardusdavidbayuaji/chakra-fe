import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import { cn } from "@/lib/utils";
import MainLayout from "@/components/layout/MainLayout";
import { useUnappliedPayments } from "@/utils/hooks/payments/use-payment-queries";
import { useAuth } from "@/utils/states";
import { TOPBAR_ROLE } from "@/utils/apis/users";

type propsAdminLayout = {
  /** id item sidebar: ringkasan | premi | buat | teralokasi | pengguna */
  active: string;
  title: string;
  crumb?: { label: string; to: string };
  /** Kelas tambahan untuk pembungkus konten (mis. gap-6, flex-row). */
  className?: string;
  children: ReactNode;
};

const AdminLayout = (props: propsAdminLayout) => {
  const { active, title, crumb, className, children } = props;
  const { user, signOut } = useAuth();
  const unappliedCount = useUnappliedPayments({ size: 1 }).data?.count;
  const navigate = useNavigate();

  // Dirender di bawah ProtectedRoute, jadi user selalu ada
  if (!user) return null;

  const handleLogout = async () => {
    await signOut();
    navigate("/login", { replace: true });
  };

  return (
    <MainLayout
      variant="admin"
      active={active}
      title={title}
      crumb={crumb}
      user={{ name: user.name, email: user.email, role: TOPBAR_ROLE[user.role] }}
      badges={unappliedCount ? { unallocated: String(unappliedCount) } : undefined}
      onLogout={() => void handleLogout()}
    >
      <div className={cn("flex w-full max-w-[1248px] flex-col gap-4", className)}>{children}</div>
    </MainLayout>
  );
};

export default AdminLayout;
