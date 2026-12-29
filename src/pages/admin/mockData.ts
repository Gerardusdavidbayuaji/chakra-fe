import { Bell, CircleAlert, Pause, Search, type LucideIcon } from "lucide-react";

import type { PillKind } from "@/utils/constants/pillKinds";

// Mock yang tersisa: Ringkasan (belum ada endpoint statistik) dan Buat premi (langkah 4).

/* ------------------------------------------------------------------ */
/* Umum                                                                */
/* ------------------------------------------------------------------ */

/** "Hari ini" pada mockup. */
export const TODAY = new Date(2026, 11, 6);

/* ------------------------------------------------------------------ */
/* Ringkasan                                                           */
/* ------------------------------------------------------------------ */

export const REJECTION_REASONS: { kind: PillKind; n: number; amount: string }[] = [
  { kind: "r_paid", n: 2, amount: "Rp 2.280.000" },
  { kind: "r_notfound", n: 1, amount: "Rp 2.000.000" },
  { kind: "r_prev", n: 1, amount: "Rp 1.100.000" },
  { kind: "r_amount", n: 1, amount: "Rp 875.000" },
  { kind: "r_inactive", n: 1, amount: "Rp 650.000" },
];

export type TodoItem = {
  icon: LucideIcon;
  tone: "danger" | "warning" | "neutral";
  title: string;
  meta: string;
  action: string;
  to: string;
};

export const TODO_ITEMS: TodoItem[] = [
  {
    icon: Search,
    tone: "danger",
    title: "Hendra Gunawan · Rp 2.000.000 tanpa cicilan yang cocok",
    meta: "Masuk 3 Des 2026, 3 hari di antrean",
    action: "Tinjau",
    to: "/admin/unallocated-payments",
  },
  {
    icon: CircleAlert,
    tone: "danger",
    title: "Ahmad Fauzi · cicilan ke-6 terlambat 9 hari",
    meta: "Masa tenggang berakhir 4 Des 2026 · Rp 1.200.000",
    action: "Lihat premi",
    to: "/admin/premiums/CHK-2026-00431",
  },
  {
    icon: CircleAlert,
    tone: "warning",
    title: "Budi Santoso membayar Rp 875.000, tagihan Rp 925.000",
    meta: "Masuk 5 Des 2026, 14.22",
    action: "Tinjau",
    to: "/admin/unallocated-payments",
  },
  {
    icon: Bell,
    tone: "warning",
    title: "2 pengingat Telegram gagal terkirim pagi ini",
    meta: "Bot diblokir oleh pengguna · Yusuf Hidayat, Lina Marlina",
    action: "Lihat",
    to: "/admin/users",
  },
  {
    icon: Pause,
    tone: "neutral",
    title: "Pengingat dijeda pada 2 premi aktif",
    meta: "Agus Wijaya (sejak 20 Nov), Fitri Handayani (sejak 1 Des)",
    action: "Lihat",
    to: "/admin/premiums",
  },
];

export const WEEK_DUE: { d: string; n: number; amount: string }[] = [
  { d: "Sen, 7 Des", n: 6, amount: "Rp 6.300.000" },
  { d: "Sel, 8 Des", n: 11, amount: "Rp 11.880.000" },
  { d: "Rab, 9 Des", n: 4, amount: "Rp 4.150.000" },
  { d: "Kam, 10 Des", n: 14, amount: "Rp 15.020.000" },
  { d: "Jum, 11 Des", n: 3, amount: "Rp 2.940.000" },
  { d: "Sab, 12 Des", n: 8, amount: "Rp 8.410.000" },
  { d: "Min, 13 Des", n: 2, amount: "Rp 2.540.000" },
];

/* ------------------------------------------------------------------ */
/* Buat premi                                                          */
/* ------------------------------------------------------------------ */

export const CUSTOMERS_WITHOUT_PREMI = [
  { id: "c1", name: "Wahyu Nugroho", email: "wahyu.nugroho@gmail.com" },
  { id: "c2", name: "Lina Marlina", email: "lina.marlina@gmail.com" },
  { id: "c3", name: "Andi Saputra", email: "andi.saputra@gmail.com" },
  { id: "c4", name: "Rudi Hartono", email: "rudi.hartono@gmail.com" },
  { id: "c5", name: "Teguh Prakoso", email: "teguh.prakoso@gmail.com" },
];

