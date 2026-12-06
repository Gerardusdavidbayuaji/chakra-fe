import type { ReactNode } from "react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import MainLayout from "@/components/layout/MainLayout";
import { ADMIN_BADGES, ADMIN_USER } from "@/pages/admin/mockData";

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

  return (
    <MainLayout
      variant="admin"
      active={active}
      title={title}
      crumb={crumb}
      user={ADMIN_USER}
      badges={ADMIN_BADGES}
      onLogout={() => toast("Keluar")}
    >
      <div className={cn("flex w-full max-w-[1248px] flex-col gap-4", className)}>{children}</div>
    </MainLayout>
  );
};

export default AdminLayout;
