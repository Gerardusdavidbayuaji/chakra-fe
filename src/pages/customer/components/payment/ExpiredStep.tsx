import { Clock } from "lucide-react";

import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PAYMENT_MOCK } from "@/pages/customer/mockData";
import StepIcon from "@/pages/customer/components/payment/StepIcon";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";

type propsExpiredStep = {
  target: PaymentTarget;
  onClose: () => void;
  onRetry: () => void;
};

const ExpiredStep = (props: propsExpiredStep) => {
  const { target, onClose, onRetry } = props;

  return (
    <>
      <StepIcon className="bg-neutral text-neutral-foreground">
        <Clock strokeWidth={1.75} aria-hidden />
      </StepIcon>
      <DialogHeader className="gap-1.5 pr-0">
        <DialogTitle className="text-lg font-bold">Link pembayaran kedaluwarsa</DialogTitle>
        <DialogDescription className="text-[13px] leading-[1.55] text-subtle-foreground">
          Link berakhir {PAYMENT_MOCK.linkExpiredAt} tanpa pembayaran. Tagihan cicilan ke-{target.installmentNo}{" "}
          tidak berubah.
        </DialogDescription>
      </DialogHeader>

      <div className="flex items-center justify-between text-[13px]">
        <span className="text-muted-foreground">Status link</span>
        <Pill kind="expired" />
      </div>

      <div className="rounded-lg bg-muted p-3 text-xs leading-normal text-subtle-foreground">
        Sudah transfer tapi status tidak berubah? Simpan bukti transfer. Pembayaran yang masuk setelah link berakhir
        dicek manual oleh admin.
      </div>

      <DialogFooter className="mt-0 flex-nowrap gap-2.5">
        <Button variant="secondary" className="min-h-12 flex-1" onClick={onClose}>
          Tutup
        </Button>
        <Button className="min-h-12 flex-[1.4]" onClick={onRetry}>
          Buat link baru
        </Button>
      </DialogFooter>
    </>
  );
};

export default ExpiredStep;
