import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { NAV_ITEMS, type NavVariant } from "@/utils/constants/navItems";

type propsBottomNav = {
  variant: NavVariant;
  active: string;
  badges?: Record<string, string>;
  className?: string;
};

/** Navigasi bawah untuk ponsel (menggantikan sidebar). */
const BottomNav = (props: propsBottomNav) => {
  const { variant, active, badges, className } = props;

  return (
    <nav
      aria-label="Navigasi utama"
      className={cn("fixed inset-x-0 bottom-0 z-40 flex border-t bg-background", className)}
    >
      {NAV_ITEMS[variant].map(({ id, label, to, icon: Icon }) => {
        const on = id === active;
        return (
          <Link
            key={id}
            to={to}
            aria-current={on ? "page" : undefined}
            className={cn(
              "relative flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] no-underline",
              on ? "font-semibold text-primary" : "font-medium text-muted-foreground"
            )}
          >
            <Icon className="size-5" aria-hidden />
            <span className="max-w-full truncate px-1">{label}</span>
            {badges?.[id] && (
              <span className="absolute right-[calc(50%-20px)] top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
                {badges[id]}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;