import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { SnapMethodId } from "@/pages/customer/mockData";
import ConfirmStep from "@/pages/customer/components/payment/ConfirmStep";
import ExpiredStep from "@/pages/customer/components/payment/ExpiredStep";
import FailedStep from "@/pages/customer/components/payment/FailedStep";
import SnapStep from "@/pages/customer/components/payment/SnapStep";
import SuccessStep from "@/pages/customer/components/payment/SuccessStep";
import WaitingStep from "@/pages/customer/components/payment/WaitingStep";
import type {
  PaymentOutcome,
  PaymentStep,
  PaymentTarget,
} from "@/pages/customer/components/payment/types";

type propsPaymentFlowDialog = {
  target: PaymentTarget;
  /** "waiting" untuk melanjutkan pembayaran yang belum terkonfirmasi. */
  initialStep?: Extract<PaymentStep, "confirm" | "waiting">;
  onClose: (outcome: PaymentOutcome) => void;
};

const CREATE_LINK_MS = 1200;
const CHECK_STATUS_MS = 900;

/** Hasil tiruan tiap metode pada popup Snap. */
const METHOD_RESULT: Record<SnapMethodId, { next: PaymentStep; label: string }> = {
  va: { next: "waiting", label: "BCA Virtual Account" },
  qris: { next: "success", label: "QRIS" },
  gopay: { next: "success", label: "GoPay" },
  shopeepay: { next: "expired", label: "ShopeePay" },
  card: { next: "failed", label: "Kartu kredit •••• 4421" },
};

/**
 * Alur bayar cicilan: konfirmasi & buat link → popup Snap (tiruan) → menunggu → berhasil/gagal/kedaluwarsa.
 * Dirender hanya saat terbuka; menutupnya melaporkan hasil lewat `onClose`.
 */
const PaymentFlowDialog = (props: propsPaymentFlowDialog) => {
  const { target, initialStep = "confirm", onClose } = props;
  const [step, setStep] = useState<PaymentStep>(initialStep);
  const [methodLabel, setMethodLabel] = useState("BCA Virtual Account");
  const [checking, setChecking] = useState(false);
  const checkCount = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const busy = step === "creating" || checking;

  const createLink = () => {
    setStep("creating");
    timer.current = setTimeout(() => setStep("snap"), CREATE_LINK_MS);
  };

  const selectMethod = (id: SnapMethodId) => {
    const { next, label } = METHOD_RESULT[id];
    setMethodLabel(label);
    setStep(next);
  };

  const checkStatus = () => {
    setChecking(true);
    timer.current = setTimeout(() => {
      setChecking(false);
      checkCount.current += 1;
      if (checkCount.current >= 2) {
        setStep("success");
      } else {
        toast.info("Pembayaran belum terkonfirmasi. Coba lagi sebentar lagi.");
      }
    }, CHECK_STATUS_MS);
  };

  const close = () => {
    onClose(step === "success" ? "paid" : step === "waiting" ? "waiting" : "idle");
  };

  const handleOpenChange = (open: boolean) => {
    if (!open && !busy) close();
  };

  const isSnap = step === "snap";

  return (
    <Dialog open onOpenChange={handleOpenChange}>
      <DialogContent
        hideClose={busy || isSnap}
        role={step === "failed" || step === "expired" ? "alertdialog" : "dialog"}
        aria-busy={step === "waiting" || undefined}
        {...(step === "success" ? { "aria-describedby": undefined } : {})}
        onInteractOutside={(e) => busy && e.preventDefault()}
        onEscapeKeyDown={(e) => busy && e.preventDefault()}
        className={cn(
          "gap-[18px] rounded-xl",
          isSnap ? "flex h-[552px] max-w-[340px] flex-col gap-0 overflow-hidden p-0" : "max-w-[400px]"
        )}
      >
        {(step === "confirm" || step === "creating") && (
          <ConfirmStep target={target} loading={step === "creating"} onCancel={close} onSubmit={createLink} />
        )}
        {step === "snap" && (
          <SnapStep target={target} onSelect={selectMethod} onClose={() => setStep("confirm")} />
        )}
        {step === "waiting" && (
          <WaitingStep target={target} checking={checking} onReopen={() => setStep("snap")} onCheck={checkStatus} />
        )}
        {step === "success" && <SuccessStep target={target} methodLabel={methodLabel} />}
        {step === "failed" && (
          <FailedStep target={target} methodLabel={methodLabel} onClose={close} onRetry={() => setStep("snap")} />
        )}
        {step === "expired" && (
          <ExpiredStep target={target} onClose={close} onRetry={createLink} />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PaymentFlowDialog;
