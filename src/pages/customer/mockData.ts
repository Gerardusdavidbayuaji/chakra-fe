import type { PillKind } from "@/utils/constants/pillKinds";

// Mock yang tersisa hanya untuk alur pembayaran (Midtrans) dan Telegram — disambungkan di langkah 5.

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
