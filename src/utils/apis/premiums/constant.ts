import type { PillKind } from "@/utils/constants/pillKinds";
import type { IPremium, PremiumStatus } from "./types";

export const PREMIUMS_QUERY_KEY = ["premiums"] as const;

export const PREMIUM_STATUS_PILL: Record<PremiumStatus, PillKind> = {
  Active: "active",
  Completed: "completed",
  Cancelled: "cancelled",
};

export const PREMIUM_STATUS_OPTIONS: { value: PremiumStatus; label: string }[] = [
  { value: "Active", label: "Aktif" },
  { value: "Completed", label: "Lunas" },
  { value: "Cancelled", label: "Dibatalkan" },
];

// TODO(api): chakra-be belum punya nama produk & nomor polis. Sementara dibentuk dari data yang ada.
/** "PRM-3F9A1C2B" — kode pendek dari id premi. */
export const premiumCode = (premium: Pick<IPremium, "id">) => `PRM-${premium.id.slice(0, 8).toUpperCase()}`;

/** "Premi 12 bulan" */
export const premiumTitle = (premium: Pick<IPremium, "tenorMonths">) => `Premi ${premium.tenorMonths} bulan`;
