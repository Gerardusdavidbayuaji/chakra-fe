import dayjs from "dayjs";

import { formatDate } from "@/utils/formatter";
import type { Installment } from "@/components/data/InstallmentTable";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";
import { INSTALLMENT_STATUS_PILL, type BillCondition, type IInstallment } from "@/utils/apis/installments";
import { premiumCode, premiumTitle, type IPremium } from "@/utils/apis/premiums";

export type ScheduleState = "paid" | "waiting" | "next" | "locked";

export type ScheduleRow = Installment & {
  id: string;
  /** Nama hari, mis. "Selasa". */
  day: string;
  state: ScheduleState;
};

export type { BillCondition };

const today = () => dayjs().startOf("day");

export const daysUntil = (date: string) => dayjs(date).startOf("day").diff(today(), "day");

/** "15 Desember 2026" */
export const formatDateLong = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const weekday = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("id-ID", { weekday: "long" });

/** "Selasa, 15 Des 2026" */
export const formatWeekdayDate = (value: string) => `${weekday(value)}, ${formatDate(value)}`;

/**
 * Jadwal cicilan dari data BE. Cicilan dibayar berurutan: hanya cicilan pertama yang belum lunas
 * yang bisa dibayar (`next`), sisanya `locked`. `waitingNo` = cicilan yang menunggu konfirmasi pembayaran.
 */
export const buildSchedule = (installments: IInstallment[], waitingNo?: number): ScheduleRow[] => {
  const open = installments.find((i) => i.status !== "Paid" && i.status !== "Cancelled");

  return installments.map((i) => {
    const isPaid = i.status === "Paid";
    let state: ScheduleState = "locked";
    if (isPaid) state = "paid";
    else if (i.id === open?.id) state = i.installmentNumber === waitingNo ? "waiting" : "next";

    return {
      id: i.id,
      no: i.installmentNumber,
      dueDate: i.dueDate,
      amount: i.amount,
      status: state === "waiting" ? "waiting" : INSTALLMENT_STATUS_PILL[i.status],
      paidAt: i.paidAt ?? undefined,
      day: weekday(i.dueDate),
      state,
    };
  });
};

export const summarize = (premium: IPremium) => {
  const total = premium.totalAmount;
  const remaining = premium.remainingAmount;
  return {
    total,
    paid: total - remaining,
    remaining,
    percent: premium.tenorMonths > 0 ? Math.round((premium.paidInstallmentCount / premium.tenorMonths) * 100) : 0,
    completed: premium.status === "Completed",
  };
};

/** Kondisi tagihan terhadap jatuh tempo dan batas masa tenggang. */
export const billConditionOf = (dueDate: string, graceDays: number): BillCondition => {
  const days = daysUntil(dueDate);
  if (days >= 0) return "normal";
  return -days <= graceDays ? "masa-tenggang" : "terlambat";
};

export const graceEndOf = (dueDate: string, graceDays: number) =>
  dayjs(dueDate).add(graceDays, "day").format("YYYY-MM-DD");

export const invoiceNo = (premium: IPremium, no: number) =>
  `CHK-INV-${premium.id.slice(0, 5).toUpperCase()}-${String(no).padStart(2, "0")}`;

export const buildPaymentTarget = (premium: IPremium, row: ScheduleRow, schedule: ScheduleRow[]): PaymentTarget => ({
  premiumName: premiumTitle(premium),
  polisNo: premiumCode(premium),
  invoiceNo: invoiceNo(premium, row.no),
  installmentNo: row.no,
  tenor: premium.tenorMonths,
  dueDate: row.dueDate,
  amount: row.amount,
  remainingAfter: Math.max(premium.remainingAmount - row.amount, 0),
  nextDueDate: schedule.find((r) => r.no === row.no + 1)?.dueDate,
});
