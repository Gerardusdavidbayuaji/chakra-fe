import dayjs from "dayjs";

import { formatDate, formatDateTime } from "@/utils/formatter";
import type { PillKind } from "@/utils/constants/pillKinds";
import { premiumCode, PREMIUM_STATUS_PILL, type IPremium } from "@/utils/apis/premiums";
import { REJECTION_REASON_LABEL, REJECTION_REASON_PILL, type IUnappliedPayment } from "@/utils/apis/payments";
import type { IUser } from "@/utils/apis/users";

/** Status tampilan premi: "overdue" = Active tetapi cicilan berikutnya lewat masa tenggang (dihitung di FE). */
export type PremiumDisplayStatus = "active" | "overdue" | "completed" | "cancelled";

export type PremiumRow = {
  id: string;
  code: string;
  name: string;
  email: string;
  total: number;
  tenor: number;
  paid: number;
  due: string;
  dueSub: string;
  status: PremiumDisplayStatus;
  reminder: "rem_on" | "rem_off" | null;
};

const daysUntil = (date: string) => dayjs(date).startOf("day").diff(dayjs().startOf("day"), "day");

export const premiumDisplayStatusOf = (premium: IPremium): PremiumDisplayStatus => {
  if (premium.status !== "Active") return PREMIUM_STATUS_PILL[premium.status] as PremiumDisplayStatus;
  if (premium.nextDueDate && -daysUntil(premium.nextDueDate) > premium.gracePeriodDays) return "overdue";
  return "active";
};

/** Nama & email nasabah; fallback bila user tidak ada di direktori (lihat useUserDirectory). */
export const customerOf = (premium: IPremium, users: Map<string, IUser> | undefined) => {
  const user = users?.get(premium.userId);
  return {
    name: user?.name ?? "Nasabah",
    email: user?.email ?? `ID ${premium.userId.slice(0, 8)}`,
    telegramLinked: user ? user.telegramChatId !== null : null,
  };
};

export const toPremiumRow = (premium: IPremium, users: Map<string, IUser> | undefined): PremiumRow => {
  const status = premiumDisplayStatusOf(premium);
  const { name, email } = customerOf(premium, users);
  const isOpen = premium.status === "Active";
  const nextNo = premium.paidInstallmentCount + 1;

  let dueSub = "";
  if (premium.status === "Cancelled") dueSub = `Dibatalkan ${formatDate(premium.updatedAt)}`;
  else if (premium.status === "Completed") dueSub = "Lunas";
  else if (premium.nextDueDate) {
    const days = daysUntil(premium.nextDueDate);
    dueSub = status === "overdue" ? `Terlambat ${-days} hari` : `Cicilan ke-${nextNo}`;
  }

  return {
    id: premium.id,
    code: premiumCode(premium),
    name,
    email,
    total: premium.totalAmount,
    tenor: premium.tenorMonths,
    paid: premium.paidInstallmentCount,
    due: isOpen && premium.nextDueDate ? formatDate(premium.nextDueDate) : "—",
    dueSub,
    status,
    reminder: isOpen ? (premium.remindersPaused ? "rem_off" : "rem_on") : null,
  };
};

export type UnappliedItem = {
  id: string;
  name: string;
  email: string;
  installment: string;
  premiumStatusPill: PillKind;
  amount: number;
  at: string;
  reason: PillKind;
  canAllocate: boolean;
  why: string;
  orderId: string;
};

export const toUnappliedItem = (payment: IUnappliedPayment): UnappliedItem => {
  const reasonLabel = payment.rejectionReason ? REJECTION_REASON_LABEL[payment.rejectionReason] : "Tidak diketahui";

  return {
    id: payment.id,
    name: payment.userName || "Nasabah",
    email: payment.userEmail,
    installment: payment.installmentNumber > 0 ? `Cicilan ke-${payment.installmentNumber}` : "Tidak diketahui",
    premiumStatusPill: PREMIUM_STATUS_PILL[payment.premiumStatus],
    amount: payment.amount,
    at: payment.settledAt ? formatDateTime(payment.settledAt) : "—",
    reason: payment.rejectionReason ? REJECTION_REASON_PILL[payment.rejectionReason] : "r_notfound",
    canAllocate: payment.canAllocate,
    why: payment.canAllocate
      ? "Bisa dialokasikan ke cicilan berikutnya yang belum lunas."
      : `${reasonLabel}. Hanya bisa refund.`,
    orderId: payment.orderId,
  };
};

/** Aksi yang mengubah data disambungkan di langkah 4. */
export const NOT_YET_CONNECTED = {
  title: "Belum tersambung ke API",
  description: "Aksi ini akan disambungkan pada langkah berikutnya (endpoint ubah data).",
};
