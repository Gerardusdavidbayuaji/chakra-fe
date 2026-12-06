import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type propsSidebarItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  active?: boolean;
  collapsed?: boolean;
  /** Mis. "6". Saat diciutkan, pindah ke pojok ikon. */
  badge?: string;
  badgeLabel?: string;
  onClick?: () => void;
};

const SidebarItem = (props: propsSidebarItem) => {
  const { to, label, icon: Icon, active, collapsed, badge, badgeLabel, onClick } = props;

  return (
    <Link
      to={to}
      title={label}
      aria-label={collapsed ? label : undefined}
      aria-current={active ? "page" : undefined}
      onClick={onClick}
      className={cn(
        "relative flex min-h-11 items-center gap-3 rounded-md text-sm no-underline transition-colors",
        collapsed ? "justify-center px-0" : "px-3",
        active
          ? "bg-primary-50 font-semibold text-primary"
          : "font-medium text-subtle-foreground hover:bg-muted"
      )}
    >
      <Icon className="size-5 shrink-0" aria-hidden />
      {!collapsed && <span className="flex-1">{label}</span>}
      {badge && (
        <span
          aria-label={badgeLabel}
          className={cn(
            "flex h-5 min-w-[22px] items-center justify-center rounded-full bg-destructive px-1.5 text-[11px] font-bold text-destructive-foreground",
            collapsed && "absolute right-1.5 top-1"
          )}
        >
          {badge}
        </span>
      )}
    </Link>
  );
};

export default SidebarItem;