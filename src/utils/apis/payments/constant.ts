import type { PillKind } from "@/utils/constants/pillKinds";
import type { PaymentRejectionReason } from "./types";

export const UNAPPLIED_PAYMENTS_QUERY_KEY = ["payments", "unapplied"] as const;

export const REJECTION_REASON_LABEL: Record<PaymentRejectionReason, string> = {
  PremiumNotActive: "Premi tidak aktif",
  InstallmentNotFound: "Cicilan tidak ditemukan",
  InstallmentAlreadyPaid: "Cicilan sudah lunas",
  PreviousInstallmentUnpaid: "Cicilan sebelumnya belum lunas",
  AmountMismatch: "Nominal tidak sesuai",
};

/** Kode metode Midtrans (payment_type) → label. */
export const PAYMENT_TYPE_LABEL: Record<string, string> = {
  bank_transfer: "Virtual Account",
  echannel: "Mandiri Bill",
  permata: "Permata VA",
  qris: "QRIS",
  gopay: "GoPay",
  shopeepay: "ShopeePay",
  credit_card: "Kartu kredit",
};

export const REJECTION_REASON_PILL: Record<PaymentRejectionReason, PillKind> = {
  PremiumNotActive: "r_inactive",
  InstallmentNotFound: "r_notfound",
  InstallmentAlreadyPaid: "r_paid",
  PreviousInstallmentUnpaid: "r_prev",
  AmountMismatch: "r_amount",
};
