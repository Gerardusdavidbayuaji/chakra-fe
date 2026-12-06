import { X } from "lucide-react";

import InfoRow from "@/components/data/InfoRow";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import StepIcon from "@/pages/customer/components/payment/StepIcon";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";

type propsFailedStep = {
  target: PaymentTarget;
  methodLabel: string;
  onClose: () => void;
  onRetry: () => void;
};

const FailedStep = (props: propsFailedStep) => {
  const { target, methodLabel, onClose, onRetry } = props;

  return (
    <>
      <StepIcon className="bg-danger text-danger-foreground">
        <X strokeWidth={2} aria-hidden />
      </StepIcon>
      <DialogHeader className="gap-1.5 pr-0">
        <DialogTitle className="text-lg font-bold">Pembayaran gagal</DialogTitle>
        <DialogDescription className="text-[13px] leading-[1.55] text-subtle-foreground">
          Bank penerbit kartu menolak transaksi. Tidak ada dana yang terpotong.
        </DialogDescription>
      </DialogHeader>

      <dl className="flex flex-col gap-2.5">
        <InfoRow className="items-center py-0 text-[13px]" label="Status transaksi" value={<Pill kind="failed" />} />
        <InfoRow className="py-0 text-[13px]" label="Metode" value={methodLabel} />
        <InfoRow className="py-0 text-[13px]" label={`Cicilan ke-${target.installmentNo}`} value="Belum lunas" />
      </dl>

      <DialogFooter className="mt-0 flex-nowrap gap-2.5">
        <Button variant="secondary" className="min-h-12 flex-1" onClick={onClose}>
          Tutup
        </Button>
        <Button className="min-h-12 flex-[1.4]" onClick={onRetry}>
          Coba metode lain
        </Button>
      </DialogFooter>
    </>
  );
};

export default FailedStep;
