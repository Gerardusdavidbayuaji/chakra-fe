import type { PaginationParams } from "@/utils/types/api";

export type InstallmentStatus = "Pending" | "Reminder1" | "Reminder2" | "Paid" | "Overdue" | "Cancelled";

/** InstallmentResponseDto */
export interface IInstallment {
  id: string;
  premiumId: string;
  installmentNumber: number;
  /** DateOnly, "YYYY-MM-DD" */
  dueDate: string;
  amount: number;
  status: InstallmentStatus;
  reminderCount: number;
  /** Terisi saat link pembayaran Midtrans dibuat */
  paymentOrderId: string | null;
  paidAt: string | null;
  createdAt: string;
}

export type ListInstallmentsParams = PaginationParams & {
  premiumId: string;
};

/** Kondisi tagihan berikutnya terhadap jatuh tempo & masa tenggang (dihitung di FE). */
export type BillCondition = "normal" | "masa-tenggang" | "terlambat";
