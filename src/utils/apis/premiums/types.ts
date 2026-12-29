import type { PaginationParams } from "@/utils/types/api";

export type PremiumStatus = "Active" | "Completed" | "Cancelled";

/** PremiumResponseDto */
export interface IPremium {
  id: string;
  userId: string;
  totalAmount: number;
  baseInstallmentAmount: number;
  tenorMonths: number;
  dueDayOfMonth: number;
  gracePeriodDays: number;
  /** DateOnly, "YYYY-MM-DD" */
  startDate: string;
  status: PremiumStatus;
  createdAt: string;
  updatedAt: string;
  paidInstallmentCount: number;
  remainingAmount: number;
  /** DateOnly, null bila tidak ada cicilan yang belum lunas */
  nextDueDate: string | null;
  remindersPaused: boolean;
}

export type ListPremiumsParams = PaginationParams;
