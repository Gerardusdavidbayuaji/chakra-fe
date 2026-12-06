import { ChevronDown, LogOut, User } from "lucide-react";

import Avatar from "@/components/ui/Avatar";
import Pill from "@/components/ui/Pill";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type TopbarUser = {
  name: string;
  email: string;
  role: "customer" | "admin";
};

type propsUserMenu = {
  user: TopbarUser;
  onProfile?: () => void;
  onLogout: () => void;
};

const UserMenu = (props: propsUserMenu) => {
  const { user, onProfile, onLogout } = props;
  const isAdmin = user.role === "admin";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex min-h-12 items-center gap-3 rounded-[14px] border bg-background py-1 pl-1 pr-2.5 text-left hover:bg-muted"
        >
          <Avatar name={user.name} tone={isAdmin ? "violet" : "info"} />
          <span className="hidden flex-col gap-0.5 sm:flex">
            <span className="flex items-center gap-2 text-[13px] font-semibold">
              {user.name}
              <Pill kind={isAdmin ? "role_admin" : "role_customer"} size="sm" />
            </span>
            <span className="text-xs text-muted-foreground">{user.email}</span>
          </span>
          <ChevronDown className="size-4 text-muted-foreground" aria-hidden />
          <span className="sr-only">Menu pengguna {user.name}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          Masuk sebagai
          <span className="block truncate text-[13px] font-semibold text-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onProfile}>
          <User aria-hidden />
          Profil
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={onLogout} className="text-danger-foreground [&_svg]:text-danger-foreground">
          <LogOut aria-hidden />
          Keluar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;