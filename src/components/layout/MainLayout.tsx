import { useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { NavVariant } from "@/utils/constants/navItems";
import { TooltipProvider } from "@/components/ui/tooltip";
import BottomNav from "@/components/layout/sidebar/BottomNav";
import Sidebar, { type SidebarFooter } from "@/components/layout/sidebar/Sidebar";
import Topbar from "@/components/layout/topbar/Topbar";
import type { TopbarUser } from "@/components/layout/topbar/UserMenu";

type propsMainLayout = {
  variant: NavVariant;
  /** id item sidebar yang aktif. */
  active: string;
  title: string;
  crumb?: { label: string; to: string };
  user: TopbarUser;
  onLogout: () => void;
  badges?: Record<string, string>;
  telegramLinked?: boolean;
  sidebarFooter?: SidebarFooter | null;
  children: ReactNode;
};

/**
 * Layout halaman setelah login (nasabah dan admin).
 * ≥1024px: sidebar tetap · 768–1023px: sidebar jadi drawer · <768px: navigasi bawah.
 */
const MainLayout = (props: propsMainLayout) => {
  const { variant, active, title, crumb, user, onLogout, badges, telegramLinked, sidebarFooter, children } = props;
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const sidebarProps = { variant, active, badges, telegramLinked, footer: sidebarFooter };

  return (
    <TooltipProvider delayDuration={150}>
      <div className="flex min-h-screen bg-muted">
        <aside className="sticky top-0 hidden h-screen shrink-0 border-r lg:block">
          <Sidebar {...sidebarProps} collapsed={collapsed} onToggleCollapsed={() => setCollapsed((c) => !c)} />
        </aside>

        <div
          className={cn("fixed inset-0 z-50 lg:hidden", !drawerOpen && "pointer-events-none invisible")}
          aria-hidden={!drawerOpen}
        >
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setDrawerOpen(false)} />
          <div className="absolute inset-y-0 left-0 border-r shadow-popover">
            <Sidebar {...sidebarProps} onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar
            title={title}
            crumb={crumb}
            user={user}
            onLogout={onLogout}
            onMenuClick={() => setDrawerOpen(true)}
          />
          <main className="flex flex-1 flex-col gap-6 px-4 pb-24 pt-6 md:px-8 md:pb-8">{children}</main>
        </div>

        <BottomNav variant={variant} active={active} badges={badges} className="md:hidden" />
      </div>
    </TooltipProvider>
  );
};

export default MainLayout;