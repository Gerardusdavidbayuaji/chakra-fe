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
    { id: "beranda", label: "Beranda", to: "/", icon: House },
    { id: "premi", label: "Premi saya", to: "/premi", icon: ShieldCheck },
    { id: "telegram", label: "Telegram", to: "/telegram", icon: Send },
  ],
  admin: [
    { id: "ringkasan", label: "Ringkasan", to: "/admin", icon: LayoutDashboard },
    { id: "premi", label: "Daftar premi", to: "/admin/premi", icon: List },
    { id: "buat", label: "Buat premi", to: "/admin/premi/baru", icon: CirclePlus },
    { id: "teralokasi", label: "Belum teralokasi", to: "/admin/belum-teralokasi", icon: Inbox },
    { id: "pengguna", label: "Pengguna", to: "/admin/pengguna", icon: Users },
  ],
};

export const NAV_META: Record<NavVariant, { subtitle: string; menuLabel: string; home: string }> = {
  customer: { subtitle: "Cicilan premi", menuLabel: "Menu", home: "/" },
  admin: { subtitle: "Konsol admin", menuLabel: "Operasional", home: "/admin" },
};