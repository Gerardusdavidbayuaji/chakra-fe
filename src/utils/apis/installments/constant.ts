import type { PillKind } from "@/utils/constants/pillKinds";
import type { BillCondition, InstallmentStatus } from "./types";

export const INSTALLMENTS_QUERY_KEY = ["installments"] as const;

export const INSTALLMENT_STATUS_PILL: Record<InstallmentStatus, PillKind> = {
  Pending: "pending",
  Reminder1: "reminder1",
  Reminder2: "reminder2",
  Paid: "paid",
  Overdue: "overdue",
  Cancelled: "cancelled",
};

/** Sama dengan Scheduler:DaysBeforeFirst di chakra-be (appsettings). */
export const FIRST_REMINDER_DAYS_BEFORE = 3;

/** Kelas Tailwind harus literal agar terdeteksi. */
export const BILL_CONDITION_STYLE: Record<
  BillCondition,
  { pill: PillKind; text: string; border: string; dot: string; alertTone?: string }
> = {
  normal: { pill: "pending", text: "text-primary", border: "border-primary", dot: "bg-primary" },
  "masa-tenggang": {
    pill: "reminder2",
    text: "text-[#8A5300]",
    border: "border-[#8A5300]",
    dot: "bg-[#8A5300]",
    alertTone: "bg-warning text-[#6B4100]",
  },
  terlambat: {
    pill: "overdue",
    text: "text-danger-foreground",
    border: "border-danger-foreground",
    dot: "bg-danger-foreground",
    alertTone: "bg-danger text-[#912018]",
  },
};
