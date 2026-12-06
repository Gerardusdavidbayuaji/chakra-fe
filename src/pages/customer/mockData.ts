import type { PillKind } from "@/utils/constants/pillKinds";
import type { TopbarUser } from "@/components/layout/topbar/UserMenu";

/** "Hari ini" pada mockup. */
export const TODAY = "2026-12-06";

export const CUSTOMER_USER: TopbarUser = {
  name: "Rina Kartika Sari",
  email: "rina.kartika@gmail.com",
  role: "customer",
};

export type PremiumIcon = "shield" | "heart" | "car";

export type Premium = {
  id: string;
  name: string;
  polisNo: string;
  icon: PremiumIcon;
  tenor: number;
  installmentAmount: number;
  /** Jatuh tempo cicilan pertama (YYYY-MM-DD). */
  startDate: string;
  paidCount: number;
  /** Waktu bayar tiap cicilan lunas; bila kosong dibuat dari tanggal jatuh tempo. */
  paidAts?: string[];
};

export const GRACE_DAYS = 7;

export const PREMIUMS: Premium[] = [
  {
    id: "prima-proteksi",
    name: "Asuransi Jiwa Prima Proteksi",
    polisNo: "CHK-2026-00418",
    icon: "shield",
    tenor: 12,
    installmentAmount: 1050000,
    startDate: "2026-08-15",
    paidCount: 4,
    paidAts: [
      "2026-08-13T09:12:00",
      "2026-09-15T19:40:00",
      "2026-10-17T11:03:00",
      "2026-11-12T10:14:00",
    ],
  },
  {
    id: "sehat-plus",
    name: "Asuransi Kesehatan Sehat Plus",
    polisNo: "CHK-2026-00571",
    icon: "heart",
    tenor: 6,
    installmentAmount: 1200000,
    startDate: "2026-11-03",
    paidCount: 2,
  },
  {
    id: "avanza-2023",
    name: "Asuransi Kendaraan Avanza 2023",
    polisNo: "CHK-2025-01192",
    icon: "car",
    tenor: 6,
    installmentAmount: 900000,
    startDate: "2026-01-20",
    paidCount: 6,
  },
];

/** id premi yang dipakai pada Beranda (tagihan berikutnya). */
export const PRIMARY_PREMIUM_ID = "prima-proteksi";

export type BillCondition = "normal" | "masa-tenggang" | "terlambat";

type BillConditionConfig = {
  pill: PillKind;
  countdownNum: string;
  countdownUnit: string;
  /** Kelas Tailwind harus literal agar terdeteksi. */
  text: string;
  border: string;
  dot: string;
  todayPos: string;
  todayLabel: string;
  todayShort: string;
  alert?: { tone: string; title: string; text: string };
};

export const BILL_CONDITIONS: Record<BillCondition, BillConditionConfig> = {
  normal: {
    pill: "pending",
    countdownNum: "9",
    countdownUnit: "hari lagi",
    text: "text-primary",
    border: "border-primary",
    dot: "bg-primary",
    todayPos: "23.1%",
    todayLabel: "6 Des",
    todayShort: "6 Des",
  },
  "masa-tenggang": {
    pill: "reminder2",
    countdownNum: "4",
    countdownUnit: "hari tersisa di masa tenggang",
    text: "text-[#8A5300]",
    border: "border-[#8A5300]",
    dot: "bg-[#8A5300]",
    todayPos: "69.2%",
    todayLabel: "18 Des",
    todayShort: "18 Des",
    alert: {
      tone: "bg-warning text-[#6B4100]",
      title: "Lewat jatuh tempo 3 hari.",
      text: "Bayar sebelum 22 Desember 2026 agar cicilan tidak tercatat terlambat.",
    },
  },
  terlambat: {
    pill: "overdue",
    countdownNum: "2",
    countdownUnit: "hari terlambat",
    text: "text-danger-foreground",
    border: "border-danger-foreground",
    dot: "bg-danger-foreground",
    todayPos: "92.3%",
    todayLabel: "24 Des",
    todayShort: "24 Des",
    alert: {
      tone: "bg-danger text-[#912018]",
      title: "Masa tenggang berakhir 22 Desember 2026.",
      text: "Cicilan ke-6 dan seterusnya tetap terkunci sampai cicilan ini lunas.",
    },
  },
};

export type RecentPayment = { title: string; meta: string; amount: string };

export const RECENT_PAYMENTS: RecentPayment[] = [
  { title: "Sehat Plus · cicilan ke-2", meta: "1 Des 2026 · GoPay", amount: "Rp 1.200.000" },
  { title: "Prima Proteksi · cicilan ke-4", meta: "12 Nov 2026 · BCA Virtual Account", amount: "Rp 1.050.000" },
];

/* ---------- Pembayaran ---------- */

export const PAYMENT_MOCK = {
  linkValidUntil: "Senin, 7 Des 2026 pukul 16.38 WIB",
  linkValidUntilShort: "7 Des 2026, 16.38",
  linkExpiredAt: "7 Des 2026 pukul 16.38",
  countdown: "23:59:41",
  vaNumber: "8077 0012 3456 7890",
  paidAt: "6 Des 2026, 16.44 WIB",
};

export const SNAP_METHODS = [
  { id: "va", title: "Virtual Account", subtitle: "BCA, Mandiri, BNI, BRI, Permata" },
  { id: "qris", title: "QRIS", subtitle: "Semua aplikasi bank dan e-wallet" },
  { id: "gopay", title: "GoPay", subtitle: "Buka aplikasi Gojek" },
  { id: "shopeepay", title: "ShopeePay", subtitle: "Buka aplikasi Shopee" },
  { id: "card", title: "Kartu kredit / debit", subtitle: "Visa, Mastercard, JCB" },
] as const;

export type SnapMethodId = (typeof SNAP_METHODS)[number]["id"];

/* ---------- Telegram ---------- */

export const TELEGRAM_MOCK = {
  bot: "@ChakraPremiBot",
  botUrl: "https://t.me/ChakraPremiBot?start=demo",
  username: "@rinaks7",
  initials: "RK",
  linkedAt: "6 Des 2026, 16.52",
  /** Link berlaku 15 menit; mockup menampilkan sisa 09:41. */
  totalSeconds: 900,
  initialSeconds: 581,
};

export const TELEGRAM_STEPS = [
  { n: "1", t: "Buka bot di Telegram", d: "Tekan tombol di bawah, atau pindai QR dari ponsel." },
  { n: "2", t: "Tekan Start", d: "Bot mengenali akun Anda dari link ini." },
  { n: "3", t: "Kembali ke halaman ini", d: "Status berubah menjadi Terhubung secara otomatis." },
];

export const TELEGRAM_REMINDERS: { kind: PillKind; text: string }[] = [
  { kind: "reminder1", text: "7 hari sebelum jatuh tempo" },
  { kind: "reminder2", text: "1 hari sebelum jatuh tempo" },
  { kind: "overdue", text: "Saat masa tenggang berakhir" },
];
