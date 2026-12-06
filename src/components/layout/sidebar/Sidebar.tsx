import { Link } from "react-router-dom";
import { ArrowRight, Check, PanelLeftClose, PanelLeftOpen, Send } from "lucide-react";

import { cn } from "@/lib/utils";
import { NAV_ITEMS, NAV_META, type NavVariant } from "@/utils/constants/navItems";
import Logo from "@/components/layout/Logo";
import SidebarItem from "@/components/layout/sidebar/SidebarItem";

export type SidebarFooter = {
  title: string;
  text: string;
  linkLabel?: string;
  to?: string;
  linked?: boolean;
};

type propsSidebar = {
  variant: NavVariant;
  /** id item aktif, mis. "beranda" / "ringkasan". */
  active: string;
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  /** Badge per item, mis. { teralokasi: "6" }. */
  badges?: Record<string, string>;
  telegramLinked?: boolean;
  /** Kartu di bawah. Default: status Telegram untuk nasabah, kosong untuk admin. */
  footer?: SidebarFooter | null;
  onNavigate?: () => void;
  className?: string;
};

const Sidebar = (props: propsSidebar) => {
  const { variant, active, collapsed, onToggleCollapsed, badges, telegramLinked, footer, onNavigate, className } = props;
  const meta = NAV_META[variant];

  const defaultFooter: SidebarFooter | null =
    variant === "customer"
      ? telegramLinked
        ? { title: "Telegram terhubung", text: "Pengingat dikirim ke Telegram sebelum jatuh tempo.", linked: true }
        : {
            title: "Telegram belum terhubung",
            text: "Hubungkan agar tidak terlewat jatuh tempo.",
            linkLabel: "Hubungkan",
            to: "/telegram",
          }
      : null;
  const card = footer === undefined ? defaultFooter : footer;

  return (
    <nav
      aria-label="Navigasi utama"
      className={cn(
        "flex h-full flex-col gap-5 bg-background px-3 pb-4 pt-5",
        collapsed ? "w-[76px]" : "w-64",
        className
      )}
    >
      <div className={cn("flex min-h-11 items-center gap-2", collapsed ? "flex-col" : "justify-between pl-2 pr-1")}>
        <Link to={meta.home} aria-label="Chakra, ke beranda" onClick={onNavigate}>
          <Logo subtitle={meta.subtitle} iconOnly={collapsed} />
        </Link>
        {onToggleCollapsed && (
          <button
            type="button"
            aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
            onClick={onToggleCollapsed}
            className="flex size-9 items-center justify-center rounded-md bg-muted text-subtle-foreground hover:bg-border"
          >
            {collapsed ? <PanelLeftOpen className="size-4" aria-hidden /> : <PanelLeftClose className="size-4" aria-hidden />}
          </button>
        )}
      </div>

      <div className="flex flex-col gap-0.5 border-t pt-1">
        {!collapsed && (
          <span className="px-3 pb-1.5 pt-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {meta.menuLabel}
          </span>
        )}
        {NAV_ITEMS[variant].map((item) => (
          <SidebarItem
            key={item.id}
            to={item.to}
            label={item.label}
            icon={item.icon}
            active={item.id === active}
            collapsed={collapsed}
            badge={badges?.[item.id]}
            badgeLabel={badges?.[item.id] ? `${badges[item.id]} perlu tindakan` : undefined}
            onClick={onNavigate}
          />
        ))}
      </div>

      <div className="flex-1" />

      {card && !collapsed && (
        <div className="flex flex-col gap-2 rounded-[14px] border bg-muted p-3.5">
          <span className="flex items-center gap-2 text-[13px] font-semibold">
            {card.linked ? (
              <Check className="size-4 text-success-foreground" aria-hidden />
            ) : (
              <Send className="size-4 text-muted-foreground" aria-hidden />
            )}
            {card.title}
          </span>
          <span className="text-xs leading-snug text-subtle-foreground">{card.text}</span>
          {card.linkLabel && card.to && (
            <Link
              to={card.to}
              onClick={onNavigate}
              className="flex min-h-6 items-center gap-1 text-xs font-bold text-primary"
            >
              {card.linkLabel}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Sidebar;