import { Link } from "react-router-dom";
import { ChevronRight, Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import UserMenu, { type TopbarUser } from "@/components/layout/topbar/UserMenu";

type propsTopbar = {
  title: string;
  crumb?: { label: string; to: string };
  user: TopbarUser;
  onLogout: () => void;
  onProfile?: () => void;
  /** Bila diisi, tombol menu muncul di layar sedang untuk membuka drawer sidebar. */
  onMenuClick?: () => void;
  className?: string;
};

const Topbar = (props: propsTopbar) => {
  const { title, crumb, user, onLogout, onProfile, onMenuClick, className } = props;

  return (
    <header
      className={cn(
        "flex min-h-[72px] flex-wrap items-center justify-between gap-3 border-b bg-background px-4 py-3 md:px-8",
        className
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {onMenuClick && (
          <Button
            variant="secondary"
            size="icon"
            aria-label="Buka menu"
            onClick={onMenuClick}
            className="hidden md:flex lg:hidden"
          >
            <Menu />
          </Button>
        )}
        <div className="flex min-w-0 flex-col gap-[3px]">
          {crumb && (
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Link to={crumb.to} className="text-muted-foreground no-underline hover:text-foreground">
                {crumb.label}
              </Link>
              <ChevronRight className="size-3" aria-hidden />
            </nav>
          )}
          <h1 className="truncate text-xl font-bold leading-tight tracking-tight">{title}</h1>
        </div>
      </div>
      <UserMenu user={user} onLogout={onLogout} onProfile={onProfile} />
    </header>
  );
};

export default Topbar;