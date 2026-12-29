import type { PremiumStatus } from "@/utils/apis/premiums";
import type { PaginationParams } from "@/utils/types/api";

export type PaymentTransactionStatus = "Pending" | "Paid" | "Failed" | "Expired" | "Unapplied" | "Allocated" | "Refunded";

export type PaymentRejectionReason =
  | "PremiumNotActive"
  | "InstallmentNotFound"
  | "InstallmentAlreadyPaid"
  | "PreviousInstallmentUnpaid"
  | "AmountMismatch";

/** PaymentTransactionDto */
export interface IPaymentTransaction {
  id: string;
  orderId: string;
  installmentId: string;
  premiumId: string;
  amount: number;
  status: PaymentTransactionStatus;
  paymentType: string | null;
  settledAt: string | null;
  rejectionReason: PaymentRejectionReason | null;
  allocatedInstallmentId: string | null;
  refundReference: string | null;
  resolutionNote: string | null;
  resolvedAt: string | null;
}

/** UnappliedPaymentDto — GET /payments/unapplied (admin) */
export interface IUnappliedPayment extends IPaymentTransaction {
  userName: string;
  userEmail: string;
  installmentNumber: number;
  premiumStatus: PremiumStatus;
  canAllocate: boolean;
}

export type ListUnappliedPaymentsParams = PaginationParams;
