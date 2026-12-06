export type PaymentTarget = {
  premiumName: string;
  polisNo: string;
  invoiceNo: string;
  installmentNo: number;
  tenor: number;
  dueDate: string;
  amount: number;
  /** Sisa premi setelah cicilan ini lunas. */
  remainingAfter: number;
  /** Jatuh tempo cicilan berikutnya (kosong bila ini cicilan terakhir). */
  nextDueDate?: string;
};

export type PaymentStep = "confirm" | "creating" | "snap" | "waiting" | "success" | "failed" | "expired";

/** Hasil akhir yang dilaporkan saat dialog ditutup. */
export type PaymentOutcome = "idle" | "waiting" | "paid";
