import {
  Ban,
  Bell,
  Check,
  Clock,
  Link2,
  Link2Off,
  Lock,
  Pause,
  Search,
  ShieldCheck,
  TriangleAlert,
  Undo2,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

export type PillTone =
  | "success"
  | "info"
  | "warning"
  | "danger"
  | "neutral"
  | "violet";

export type PillKind =
  // Cicilan
  | "pending"
  | "reminder1"
  | "reminder2"
  | "paid"
  | "overdue"
  | "cancelled"
  // Premi
  | "active"
  | "completed"
  // Pembayaran & link
  | "waiting"
  | "link_active"
  | "failed"
  | "expired"
  // Rekonsiliasi
  | "open"
  | "allocated"
  | "refunded"
  // Alasan ditolak
  | "r_inactive"
  | "r_notfound"
  | "r_paid"
  | "r_prev"
  | "r_amount"
  // Pengingat & Telegram
  | "rem_on"
  | "rem_off"
  | "linked"
  | "unlinked"
  // Peran
  | "role_customer"
  | "role_admin";

export const TONE_CLASS: Record<PillTone, string> = {
  success: "bg-success text-success-foreground",
  info: "bg-info text-info-foreground",
  warning: "bg-warning text-warning-foreground",
  danger: "bg-danger text-danger-foreground",
  neutral: "bg-neutral text-neutral-foreground",
  violet: "bg-violet text-violet-foreground",
};

type PillKindConfig = { label: string; tone: PillTone; icon: LucideIcon };

export const PILL_KINDS: Record<PillKind, PillKindConfig> = {
  paid: { label: "Lunas", tone: "success", icon: Check },
  active: { label: "Aktif", tone: "success", icon: Check },
  completed: { label: "Lunas", tone: "success", icon: Check },
  pending: { label: "Menunggu", tone: "info", icon: Clock },
  reminder1: { label: "Pengingat 1", tone: "warning", icon: Bell },
  reminder2: { label: "Pengingat 2", tone: "warning", icon: Bell },
  overdue: { label: "Terlambat", tone: "danger", icon: TriangleAlert },
  cancelled: { label: "Dibatalkan", tone: "neutral", icon: Ban },
  failed: { label: "Gagal", tone: "danger", icon: X },
  expired: { label: "Kedaluwarsa", tone: "neutral", icon: Clock },
  waiting: { label: "Menunggu konfirmasi", tone: "info", icon: Clock },
  allocated: { label: "Teralokasi", tone: "success", icon: Check },
  refunded: { label: "Direfund", tone: "violet", icon: Undo2 },
  open: { label: "Perlu tindakan", tone: "warning", icon: TriangleAlert },
  rem_on: { label: "Aktif", tone: "info", icon: Bell },
  rem_off: { label: "Dijeda", tone: "neutral", icon: Pause },
  linked: { label: "Terhubung", tone: "success", icon: Check },
  unlinked: { label: "Belum terhubung", tone: "neutral", icon: Link2Off },
  link_active: { label: "Link aktif", tone: "info", icon: Link2 },
  r_inactive: { label: "Premi tidak aktif", tone: "neutral", icon: Ban },
  r_notfound: { label: "Cicilan tidak ditemukan", tone: "danger", icon: Search },
  r_paid: { label: "Cicilan sudah lunas", tone: "info", icon: Check },
  r_prev: { label: "Cicilan sebelumnya belum lunas", tone: "warning", icon: Lock },
  r_amount: { label: "Nominal tidak sesuai", tone: "warning", icon: TriangleAlert },
  role_customer: { label: "Nasabah", tone: "info", icon: User },
  role_admin: { label: "Admin", tone: "violet", icon: ShieldCheck },
};