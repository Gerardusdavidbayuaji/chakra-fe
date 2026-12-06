import dayjs from "dayjs";

import { formatDate } from "@/utils/formatter";
import type { Installment } from "@/components/data/InstallmentTable";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";
import { PREMIUMS, TODAY, type Premium } from "@/pages/customer/mockData";

export type ScheduleState = "paid" | "waiting" | "next" | "locked";

export type ScheduleRow = Installment & {
  /** Nama hari, mis. "Selasa". */
  day: string;
  state: ScheduleState;
};

export const findPremium = (id: string | undefined) => PREMIUMS.find((p) => p.id === id);

export const daysUntil = (date: string) => dayjs(date).startOf("day").diff(dayjs(TODAY), "day");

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

/** Membangun jadwal cicilan bulanan. `waitingNo` = cicilan yang menunggu konfirmasi. */
export const buildSchedule = (premium: Premium, paidCount = premium.paidCount, waitingNo?: number): ScheduleRow[] =>
  Array.from({ length: premium.tenor }, (_, i) => {
    const no = i + 1;
    const dueDate = dayjs(premium.startDate).add(i, "month").format("YYYY-MM-DD");
    const paid = i < paidCount;
    const state: ScheduleState = paid ? "paid" : no === waitingNo ? "waiting" : i === paidCount ? "next" : "locked";
    return {
      no,
      dueDate,
      amount: premium.installmentAmount,
      status: paid ? "paid" : state === "waiting" ? "waiting" : "pending",
      paidAt: paid ? (premium.paidAts?.[i] ?? `${dueDate}T10:00:00`) : undefined,
      day: weekday(dueDate),
      state,
    };
  });

export const summarize = (premium: Premium, paidCount = premium.paidCount) => {
  const total = premium.tenor * premium.installmentAmount;
  const paid = paidCount * premium.installmentAmount;
  return {
    total,
    paid,
    remaining: total - paid,
    percent: Math.round((paidCount / premium.tenor) * 100),
    completed: paidCount >= premium.tenor,
  };
};

export const invoiceNo = (premium: Premium, no: number) =>
  `CHK-INV-${premium.polisNo.slice(-5)}-${String(no).padStart(2, "0")}`;

export const buildPaymentTarget = (premium: Premium, row: ScheduleRow, schedule: ScheduleRow[]): PaymentTarget => ({
  premiumName: premium.name,
  polisNo: premium.polisNo,
  invoiceNo: invoiceNo(premium, row.no),
  installmentNo: row.no,
  tenor: premium.tenor,
  dueDate: row.dueDate,
  amount: row.amount,
  remainingAfter: summarize(premium, row.no).remaining,
  nextDueDate: schedule.find((r) => r.no === row.no + 1)?.dueDate,
});
