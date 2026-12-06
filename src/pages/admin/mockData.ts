import { Bell, CircleAlert, Pause, Search, type LucideIcon } from "lucide-react";

import type { PillKind } from "@/utils/constants/pillKinds";

/* ------------------------------------------------------------------ */
/* Umum                                                                */
/* ------------------------------------------------------------------ */

export const ADMIN_USER = {
  name: "Dimas Prasetyo",
  email: "dimas.prasetyo@chakra.id",
  role: "admin" as const,
};

export const ADMIN_BADGES = { teralokasi: "6" };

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
    to: "/admin/belum-teralokasi",
  },
  {
    icon: CircleAlert,
    tone: "danger",
    title: "Ahmad Fauzi · cicilan ke-6 terlambat 9 hari",
    meta: "Masa tenggang berakhir 4 Des 2026 · Rp 1.200.000",
    action: "Lihat premi",
    to: "/admin/premi/CHK-2026-00431",
  },
  {
    icon: CircleAlert,
    tone: "warning",
    title: "Budi Santoso membayar Rp 875.000, tagihan Rp 925.000",
    meta: "Masuk 5 Des 2026, 14.22",
    action: "Tinjau",
    to: "/admin/belum-teralokasi",
  },
  {
    icon: Bell,
    tone: "warning",
    title: "2 pengingat Telegram gagal terkirim pagi ini",
    meta: "Bot diblokir oleh pengguna · Yusuf Hidayat, Lina Marlina",
    action: "Lihat",
    to: "/admin/pengguna",
  },
  {
    icon: Pause,
    tone: "neutral",
    title: "Pengingat dijeda pada 2 premi aktif",
    meta: "Agus Wijaya (sejak 20 Nov), Fitri Handayani (sejak 1 Des)",
    action: "Lihat",
    to: "/admin/premi",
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
/* Daftar premi                                                        */
/* ------------------------------------------------------------------ */

export type PremiStatus = "active" | "overdue" | "completed" | "cancelled";

export type PremiRow = {
  /** No. polis, dipakai sebagai id rute. */
  id: string;
  name: string;
  email: string;
  total: number;
  tenor: number;
  paid: number;
  due: string;
  dueSub: string;
  status: PremiStatus;
  reminder: "rem_on" | "rem_off" | null;
};

type SeedPremi = [string, string, number, number, number, string, string, PremiStatus, PremiRow["reminder"]];

const SEED_PREMI: SeedPremi[] = [
  ["Rina Kartika Sari", "rina.kartika@gmail.com", 12600000, 12, 4, "15 Des 2026", "Cicilan ke-5", "active", "rem_on"],
  ["Budi Santoso", "budi.santoso@yahoo.co.id", 11100000, 12, 2, "10 Des 2026", "Cicilan ke-3", "active", "rem_on"],
  ["Siti Nurhaliza", "siti.nurhaliza@outlook.com", 18000000, 12, 7, "20 Des 2026", "Cicilan ke-8", "active", "rem_on"],
  ["Ahmad Fauzi", "ahmad.fauzi@gmail.com", 9600000, 8, 5, "27 Nov 2026", "Terlambat 9 hari", "overdue", "rem_on"],
  ["Dewi Lestari", "dewi.lestari@gmail.com", 7800000, 12, 1, "—", "Dibatalkan 28 Nov 2026", "cancelled", null],
  ["Agus Wijaya", "agus.wijaya@gmail.com", 13200000, 12, 2, "8 Des 2026", "Cicilan ke-3", "active", "rem_off"],
  ["Maya Anggraini", "maya.anggraini@gmail.com", 9360000, 12, 11, "18 Des 2026", "Cicilan ke-12", "active", "rem_on"],
  ["Hendra Gunawan", "hendra.gunawan@gmail.com", 24000000, 24, 13, "1 Jan 2027", "Cicilan ke-14", "active", "rem_on"],
  ["Yusuf Hidayat", "yusuf.hidayat@gmail.com", 6000000, 6, 6, "—", "Lunas 30 Okt 2026", "completed", null],
  ["Fitri Handayani", "fitri.handayani@gmail.com", 14400000, 12, 9, "12 Des 2026", "Cicilan ke-10", "active", "rem_off"],
];

/** Nomor polis: baris pertama persis seperti mockup (CHK-2026-00418). */
const POLICY_IDS = [
  "CHK-2026-00418",
  "CHK-2026-00602",
  "CHK-2026-00377",
  "CHK-2026-00431",
  "CHK-2026-00290",
  "CHK-2026-00355",
  "CHK-2026-00112",
  "CHK-2026-00087",
  "CHK-2026-00064",
  "CHK-2026-00340",
];

const FIRST_NAMES = ["Andi", "Bayu", "Citra", "Dian", "Eko", "Farah", "Gita", "Hadi", "Indah", "Joko", "Kiki", "Lina", "Mega", "Nanda", "Oki", "Putri", "Rudi", "Sinta", "Teguh", "Umar", "Vina", "Wati", "Yudi", "Zahra"];
const LAST_NAMES = ["Saputra", "Pratama", "Wulandari", "Hartono", "Marlina", "Prakoso", "Susanto", "Rahayu", "Nugraha", "Permata", "Kusuma", "Halim"];
const TENORS = [6, 12, 12, 12, 24];
const DUE_DATES = ["8 Des 2026", "9 Des 2026", "10 Des 2026", "12 Des 2026", "14 Des 2026", "15 Des 2026", "18 Des 2026", "20 Des 2026", "25 Des 2026", "2 Jan 2027"];

/** 258 baris tambahan agar total 268 (248 aktif, 14 terlambat, 12 lunas, 8 dibatalkan). */
const generatePremi = (): SeedPremi[] => {
  const out: SeedPremi[] = [];
  for (let i = 0; i < 258; i++) {
    const first = FIRST_NAMES[i % FIRST_NAMES.length];
    const last = LAST_NAMES[(i * 5 + Math.floor(i / FIRST_NAMES.length)) % LAST_NAMES.length];
    const name = `${first} ${last}`;
    const email = `${first}.${last}${i}@gmail.com`.toLowerCase();
    const tenor = TENORS[i % TENORS.length];
    const total = tenor * (650000 + ((i * 37) % 12) * 50000);
    // 11 lunas, 7 batal, 13 terlambat, sisanya aktif.
    let status: PremiStatus = "active";
    if (i % 23 === 7) status = "completed";
    else if (i % 37 === 11 || i === 3) status = "cancelled";
    else if (i % 19 === 3) status = "overdue";
    if (status === "completed") {
      out.push([name, email, total, tenor, tenor, "—", "Lunas 12 Nov 2026", status, null]);
    } else if (status === "cancelled") {
      const paid = 1 + (i % Math.max(1, tenor - 1));
      out.push([name, email, total, tenor, paid, "—", "Dibatalkan 20 Nov 2026", status, null]);
    } else {
      const paid = i % tenor;
      const late = status === "overdue";
      out.push([
        name, email, total, tenor, paid,
        late ? "30 Nov 2026" : DUE_DATES[i % DUE_DATES.length],
        late ? `Terlambat ${3 + (i % 9)} hari` : `Cicilan ke-${paid + 1}`,
        status, i % 11 === 0 ? "rem_off" : "rem_on",
      ]);
    }
  }
  return out;
};

const toPremiRow = (s: SeedPremi, i: number): PremiRow => ({
  id: POLICY_IDS[i] ?? `CHK-2026-${String(1000 + i).padStart(5, "0")}`,
  name: s[0],
  email: s[1],
  total: s[2],
  tenor: s[3],
  paid: s[4],
  due: s[5],
  dueSub: s[6],
  status: s[7],
  reminder: s[8],
});

export const PREMI_ROWS: PremiRow[] = [...SEED_PREMI, ...generatePremi()].map(toPremiRow);

/* ------------------------------------------------------------------ */
/* Detail premi                                                        */
/* ------------------------------------------------------------------ */

export type InstallmentStatus = "paid" | "pending";

export type DetailInstallment = {
  no: number;
  due: string;
  amount: number;
  status: InstallmentStatus;
  hasLink: boolean;
  paidAt: string;
  via: string;
  ref: string;
};

export type ActivityItem = {
  title: string;
  meta: string;
  tone: "primary" | "success" | "warning" | "neutral" | "danger";
};

export type PremiDetail = {
  id: string;
  product: string;
  name: string;
  email: string;
  telegramLinked: boolean;
  total: number;
  tenor: number;
  dueDay: number;
  grace: number;
  start: string;
  installments: DetailInstallment[];
  activity: ActivityItem[];
  /** Cicilan dengan link Midtrans aktif: premi tidak bisa diedit. */
  lock?: { text: string };
  reminderOn: boolean;
  cancelled: boolean;
};

const RINA_DUE = ["15 Agu 2026", "15 Sep 2026", "15 Okt 2026", "15 Nov 2026", "15 Des 2026", "15 Jan 2027", "15 Feb 2027", "15 Mar 2027", "15 Apr 2027", "15 Mei 2027", "15 Jun 2027", "15 Jul 2027"];
const RINA_PAID = [
  ["13 Agu 2026, 09.12", "Midtrans · BCA VA", "MT-8812094"],
  ["15 Sep 2026, 19.40", "Midtrans · GoPay", "MT-9034417"],
  ["17 Okt 2026, 11.03", "Manual · Dimas Prasetyo", "TRF-BCA-171026"],
  ["12 Nov 2026, 10.14", "Midtrans · BCA VA", "MT-9921570"],
];

const RINA_DETAIL: PremiDetail = {
  id: "CHK-2026-00418",
  product: "Asuransi Jiwa Prima Proteksi",
  name: "Rina Kartika Sari",
  email: "rina.kartika@gmail.com",
  telegramLinked: false,
  total: 12600000,
  tenor: 12,
  dueDay: 15,
  grace: 7,
  start: "15 Agu 2026",
  reminderOn: true,
  cancelled: false,
  lock: {
    text: "Nasabah membuat link untuk cicilan ke-5 pada 6 Des 2026 pukul 16.38, berlaku sampai 7 Des 2026 pukul 16.38. Edit tersedia lagi setelah link dibayar atau kedaluwarsa.",
  },
  installments: RINA_DUE.map((due, i) => ({
    no: i + 1,
    due,
    amount: 1050000,
    status: i < 4 ? "paid" : "pending",
    hasLink: i === 4,
    paidAt: i < 4 ? RINA_PAID[i][0] : "—",
    via: i < 4 ? RINA_PAID[i][1] : i === 4 ? "Link Midtrans dibuat 6 Des" : "",
    ref: i < 4 ? RINA_PAID[i][2] : "",
  })),
  activity: [
    { title: "Link pembayaran dibuat", meta: "6 Des 2026, 16.38 · cicilan ke-5 · oleh nasabah", tone: "primary" },
    { title: "Cicilan ke-4 lunas", meta: "12 Nov 2026, 10.14 · Midtrans BCA VA", tone: "success" },
    { title: "Cicilan ke-3 ditandai lunas manual", meta: "17 Okt 2026, 11.03 · Dimas Prasetyo · ref TRF-BCA-171026", tone: "success" },
    { title: "Pengingat 2 tidak terkirim", meta: "14 Okt 2026 · Telegram belum terhubung", tone: "warning" },
    { title: "Cicilan ke-2 lunas", meta: "15 Sep 2026, 19.40 · Midtrans GoPay", tone: "success" },
    { title: "Premi dibuat", meta: "1 Agu 2026, 10.20 · Dimas Prasetyo", tone: "neutral" },
  ],
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

/** Detail premi generik untuk baris selain Rina (data sampel). */
const buildGenericDetail = (row: PremiRow): PremiDetail => {
  const amount = Math.round(row.total / row.tenor);
  const nextDue = row.due === "—" ? null : row.due;
  const installments: DetailInstallment[] = Array.from({ length: row.tenor }, (_, i) => {
    const monthIndex = (7 + i) % 12;
    const year = 2026 + Math.floor((7 + i) / 12);
    const paid = i < row.paid;
    return {
      no: i + 1,
      due: i === row.paid && nextDue ? nextDue : `15 ${MONTHS[monthIndex]} ${year}`,
      amount,
      status: paid ? "paid" : "pending",
      hasLink: false,
      paidAt: paid ? `14 ${MONTHS[monthIndex]} ${year}, 10.00` : "—",
      via: paid ? "Midtrans · BCA VA" : "",
      ref: paid ? `MT-${8800000 + i * 137}` : "",
    };
  });
  return {
    id: row.id,
    product: "Asuransi Jiwa Prima Proteksi",
    name: row.name,
    email: row.email,
    telegramLinked: row.reminder === "rem_on",
    total: row.total,
    tenor: row.tenor,
    dueDay: 15,
    grace: 7,
    start: "15 Agu 2026",
    reminderOn: row.reminder !== "rem_off",
    cancelled: row.status === "cancelled",
    installments,
    activity: [
      ...(row.paid > 0
        ? [{ title: `Cicilan ke-${row.paid} lunas`, meta: "Midtrans · BCA VA", tone: "success" as const }]
        : []),
      { title: "Premi dibuat", meta: "1 Agu 2026, 10.20 · Dimas Prasetyo", tone: "neutral" as const },
    ],
  };
};

export const getPremiDetail = (id: string): PremiDetail | undefined => {
  if (id === RINA_DETAIL.id) return structuredClone(RINA_DETAIL);
  const row = PREMI_ROWS.find((r) => r.id === id);
  return row ? buildGenericDetail(row) : undefined;
};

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

/* ------------------------------------------------------------------ */
/* Belum teralokasi                                                    */
/* ------------------------------------------------------------------ */

export type UnappliedItem = {
  id: string;
  name: string;
  email: string;
  installment: string;
  premiStatus: PillKind;
  amount: number;
  at: string;
  reason: PillKind;
  canAllocate: boolean;
  why: string;
  orderId: string;
  /** Cicilan tujuan alokasi (untuk teks riwayat). */
  allocateTo?: string;
};

export const UNAPPLIED_ITEMS: UnappliedItem[] = [
  { id: "u1", name: "Hendra Gunawan", email: "hendra.gunawan@gmail.com", installment: "Tidak diketahui", premiStatus: "active", amount: 2000000, at: "3 Des 2026, 21.07", reason: "r_notfound", canAllocate: false, why: "Order ID tidak cocok dengan cicilan mana pun.", orderId: "CHK-INV-00087-XX" },
  { id: "u2", name: "Dewi Lestari", email: "dewi.lestari@gmail.com", installment: "Cicilan ke-2", premiStatus: "cancelled", amount: 650000, at: "4 Des 2026, 08.15", reason: "r_inactive", canAllocate: false, why: "Premi dibatalkan 28 Nov 2026. Hanya bisa refund.", orderId: "CHK-INV-00290-02" },
  { id: "u3", name: "Siti Nurhaliza", email: "siti.nurhaliza@outlook.com", installment: "Cicilan ke-7", premiStatus: "active", amount: 1500000, at: "4 Des 2026, 19.52", reason: "r_paid", canAllocate: true, why: "Akan dialokasikan ke cicilan ke-8 (nominal sama).", orderId: "CHK-INV-00377-07", allocateTo: "cicilan ke-8" },
  { id: "u4", name: "Agus Wijaya", email: "agus.wijaya@gmail.com", installment: "Cicilan ke-4", premiStatus: "active", amount: 1100000, at: "5 Des 2026, 10.30", reason: "r_prev", canAllocate: true, why: "Akan dialokasikan ke cicilan ke-3 yang belum lunas.", orderId: "CHK-INV-00355-04", allocateTo: "cicilan ke-3" },
  { id: "u5", name: "Budi Santoso", email: "budi.santoso@yahoo.co.id", installment: "Cicilan ke-3", premiStatus: "active", amount: 875000, at: "5 Des 2026, 14.22", reason: "r_amount", canAllocate: false, why: "Kurang Rp 50.000 dari tagihan Rp 925.000.", orderId: "CHK-INV-00602-03" },
  { id: "u6", name: "Maya Anggraini", email: "maya.anggraini@gmail.com", installment: "Cicilan ke-11", premiStatus: "active", amount: 780000, at: "6 Des 2026, 07.48", reason: "r_paid", canAllocate: true, why: "Akan dialokasikan ke cicilan ke-12 (terakhir).", orderId: "CHK-INV-00112-11", allocateTo: "cicilan ke-12 (terakhir)" },
];

export type DoneItem = {
  id: string;
  name: string;
  amount: string;
  kind: "allocated" | "refunded";
  detail: string;
  meta: string;
};

export const DONE_ITEMS: DoneItem[] = [
  { id: "d1", name: "Rudi Hartono", amount: "Rp 1.250.000", kind: "allocated", detail: "Ke cicilan ke-6", meta: "5 Des 2026, 09.40 · Dimas Prasetyo" },
  { id: "d2", name: "Lina Marlina", amount: "Rp 500.000", kind: "refunded", detail: "Ref BCA-TRF-20261204-0177", meta: "4 Des 2026, 16.05 · Dimas Prasetyo · \"Premi dibatalkan atas permintaan nasabah\"" },
  { id: "d3", name: "Andi Saputra", amount: "Rp 990.000", kind: "allocated", detail: "Ke cicilan ke-2", meta: "3 Des 2026, 11.18 · Sari Wulandari" },
  { id: "d4", name: "Teguh Prakoso", amount: "Rp 2.100.000", kind: "refunded", detail: "Ref MANDIRI-2611290042", meta: "29 Nov 2026, 14.51 · Sari Wulandari" },
];

/* ------------------------------------------------------------------ */
/* Pengguna                                                            */
/* ------------------------------------------------------------------ */

export type UserRow = {
  id: string;
  name: string;
  email: string;
  role: "role_customer" | "role_admin";
  handle: string;
  activePremi: number;
  joined: string;
};

const SEED_USERS: [string, string, UserRow["role"], string, number, string][] = [
  ["Wahyu Nugroho", "wahyu.nugroho@gmail.com", "role_customer", "", 0, "6 Des 2026"],
  ["Maya Anggraini", "maya.anggraini@gmail.com", "role_customer", "@mayaangg", 1, "2 Des 2025"],
  ["Agus Wijaya", "agus.wijaya@gmail.com", "role_customer", "@aguswjy", 1, "14 Sep 2026"],
  ["Budi Santoso", "budi.santoso@yahoo.co.id", "role_customer", "", 1, "28 Agu 2026"],
  ["Rina Kartika Sari", "rina.kartika@gmail.com", "role_customer", "", 2, "1 Agu 2026"],
  ["Sari Wulandari", "sari.wulandari@chakra.id", "role_admin", "@sariw_chakra", 0, "12 Jul 2025"],
  ["Siti Nurhaliza", "siti.nurhaliza@outlook.com", "role_customer", "@sitinur", 1, "30 Apr 2026"],
  ["Ahmad Fauzi", "ahmad.fauzi@gmail.com", "role_customer", "@fauzi_ahm", 1, "25 Mar 2026"],
  ["Hendra Gunawan", "hendra.gunawan@gmail.com", "role_customer", "@hendragun", 1, "1 Nov 2025"],
  ["Dimas Prasetyo", "dimas.prasetyo@chakra.id", "role_admin", "@dimasp", 0, "3 Jun 2025"],
];

/** 221 pengguna tambahan: total 231, 164 terhubung Telegram (7 dari 10 pertama + 157). */
const JOINED = ["3 Jan 2026", "17 Feb 2026", "9 Mar 2026", "21 Mei 2026", "11 Jun 2026", "30 Jul 2026", "5 Okt 2025", "19 Des 2025"];

const EXTRA_USERS: UserRow[] = Array.from({ length: 221 }, (_, i) => {
  const first = FIRST_NAMES[(i * 7) % FIRST_NAMES.length];
  const last = LAST_NAMES[(i * 3 + Math.floor(i / FIRST_NAMES.length)) % LAST_NAMES.length];
  const linked = i % 7 >= 2;
  return {
    id: `ux${i}`,
    name: `${first} ${last}`,
    email: `${first}.${last}${i}@gmail.com`.toLowerCase(),
    role: "role_customer",
    handle: linked ? `@${first.toLowerCase()}${last.toLowerCase().slice(0, 3)}${i}` : "",
    activePremi: i % 5 === 0 ? 0 : 1,
    joined: JOINED[i % JOINED.length],
  };
});

// Pastikan tepat 157 terhubung pada data tambahan.
{
  let linkedCount = EXTRA_USERS.filter((u) => u.handle).length;
  for (let i = 0; linkedCount !== 157 && i < EXTRA_USERS.length; i++) {
    const u = EXTRA_USERS[i];
    if (linkedCount > 157 && u.handle) {
      u.handle = "";
      linkedCount--;
    } else if (linkedCount < 157 && !u.handle) {
      u.handle = `@${u.name.split(" ")[0].toLowerCase()}${i}`;
      linkedCount++;
    }
  }
}

export const USER_ROWS: UserRow[] = [
  ...SEED_USERS.map(
    (d, i): UserRow => ({
      id: `us${i}`,
      name: d[0],
      email: d[1],
      role: d[2],
      handle: d[3],
      activePremi: d[4],
      joined: d[5],
    })
  ),
  ...EXTRA_USERS,
];
