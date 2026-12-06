import type { ReactNode } from "react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import MainLayout from "@/components/layout/MainLayout";
import { CUSTOMER_USER } from "@/pages/customer/mockData";

type propsCustomerLayout = {
  active: "beranda" | "premi" | "telegram";
  title: string;
  crumb?: { label: string; to: string };
  telegramLinked?: boolean;
  /** Kelas tambahan untuk pembungkus konten (jarak antar bagian). */
  className?: string;
  children: ReactNode;
};

const CustomerLayout = (props: propsCustomerLayout) => {
  const { active, title, crumb, telegramLinked = false, className, children } = props;

  return (
    <MainLayout
      variant="customer"
      active={active}
      title={title}
      crumb={crumb}
      user={CUSTOMER_USER}
      telegramLinked={telegramLinked}
      onLogout={() => toast.info("Anda keluar dari akun (demo).")}
    >
      <div className={cn("flex w-full max-w-[1248px] flex-col gap-6", className)}>{children}</div>
    </MainLayout>
  );
};

export default CustomerLayout;
