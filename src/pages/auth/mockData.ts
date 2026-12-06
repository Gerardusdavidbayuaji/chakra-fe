export type PreviewRowKind = "paid" | "pay" | "locked";

export type PreviewRow = {
  no: string;
  date: string;
  amount: string;
  label: string;
  kind: PreviewRowKind;
};

export const LOGIN_DEMO = {
  email: "rina.kartika@gmail.com",
  password: "chakra-2026",
};

export const PREVIEW_TITLE = "Jadwal cicilan · Prima Proteksi";
export const PREVIEW_PROGRESS = "4 dari 12 lunas";

export const PREVIEW_ROWS: PreviewRow[] = [
  { no: "3", date: "15 Okt 2026", amount: "Rp 1.050.000", label: "Lunas", kind: "paid" },
  { no: "4", date: "15 Nov 2026", amount: "Rp 1.050.000", label: "Lunas", kind: "paid" },
  { no: "5", date: "15 Des 2026", amount: "Rp 1.050.000", label: "Bayar", kind: "pay" },
  { no: "6", date: "15 Jan 2027", amount: "Rp 1.050.000", label: "Terkunci", kind: "locked" },
];

export const CUSTOMER_USER = {
  name: "Rina Kartika",
  email: "rina.kartika@gmail.com",
  role: "customer" as const,
};

export const MISSING_PATH = "/premi/CHK-2026-99999";

export const STATUS_EMPTY_EMAIL = "wahyu.nugroho@gmail.com";

export const STATUS_SEARCH = { query: "santosa", suggestion: "santoso", filter: "Status: Terlambat" };

export const STATUS_TABLE_COLUMNS = ["Nasabah", "Total", "Status"] as const;
