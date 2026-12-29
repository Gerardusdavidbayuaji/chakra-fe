import {
  CirclePlus,
  House,
  Inbox,
  LayoutDashboard,
  List,
  Send,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavVariant = "customer" | "admin";

export type NavItem = {
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: Record<NavVariant, NavItem[]> = {
  customer: [
    { id: "home", label: "Beranda", to: "/", icon: House },
    { id: "premiums", label: "Premi saya", to: "/premiums", icon: ShieldCheck },
    { id: "telegram", label: "Telegram", to: "/telegram", icon: Send },
  ],
  admin: [
    { id: "overview", label: "Ringkasan", to: "/admin", icon: LayoutDashboard },
    { id: "premiums", label: "Daftar premi", to: "/admin/premiums", icon: List },
    { id: "create", label: "Buat premi", to: "/admin/premiums/new", icon: CirclePlus },
    { id: "unallocated", label: "Belum teralokasi", to: "/admin/unallocated-payments", icon: Inbox },
    { id: "users", label: "Pengguna", to: "/admin/users", icon: Users },
  ],
};

export const NAV_META: Record<NavVariant, { subtitle: string; menuLabel: string; home: string }> = {
  customer: { subtitle: "Cicilan premi", menuLabel: "Menu", home: "/" },
  admin: { subtitle: "Konsol admin", menuLabel: "Operasional", home: "/admin" },
};