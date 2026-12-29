import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

import { cn } from "@/lib/utils";
import MainLayout from "@/components/layout/MainLayout";
import { useAuth } from "@/utils/states";
import { TOPBAR_ROLE } from "@/utils/apis/users";

type propsCustomerLayout = {
  active: "home" | "premiums" | "telegram";
  title: string;
  crumb?: { label: string; to: string };
  telegramLinked?: boolean;
  /** Kelas tambahan untuk pembungkus konten (jarak antar bagian). */
  className?: string;
  children: ReactNode;
};

const CustomerLayout = (props: propsCustomerLayout) => {
  const { active, title, crumb, telegramLinked, className, children } = props;
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  // Dirender di bawah ProtectedRoute, jadi user selalu ada
  if (!user) return null;

  const handleLogout = async () => {
    await signOut();
    navigate("/login", { replace: true });
  };

  return (
    <MainLayout
      variant="customer"
      active={active}
      title={title}
      crumb={crumb}
      user={{ name: user.name, email: user.email, role: TOPBAR_ROLE[user.role] }}
      telegramLinked={telegramLinked ?? user.telegramChatId !== null}
      onLogout={() => void handleLogout()}
    >
      <div className={cn("flex w-full max-w-[1248px] flex-col gap-6", className)}>{children}</div>
    </MainLayout>
  );
};

export default CustomerLayout;
