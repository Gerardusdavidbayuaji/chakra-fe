import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

import { formatDate, formatRupiah } from "@/utils/formatter";
import InfoRow from "@/components/data/InfoRow";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PAYMENT_MOCK } from "@/pages/customer/mockData";
import StepIcon from "@/pages/customer/components/payment/StepIcon";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";

type propsSuccessStep = {
  target: PaymentTarget;
  methodLabel: string;
};

const SuccessStep = (props: propsSuccessStep) => {
  const { target, methodLabel } = props;

  return (
    <>
      <StepIcon className="bg-success text-success-foreground">
        <Check strokeWidth={2} aria-hidden />
      </StepIcon>
      <DialogHeader className="gap-1.5 pr-0">
        <DialogTitle className="text-lg font-bold">Pembayaran diterima</DialogTitle>
        <p className="text-[30px] font-extrabold tracking-[-0.02em]">{formatRupiah(target.amount)}</p>
      </DialogHeader>

      <dl className="flex flex-col gap-2.5">
        <InfoRow
          className="items-center py-0 text-[13px]"
          label={`Cicilan ke-${target.installmentNo} dari ${target.tenor}`}
          value={<Pill kind="paid" />}
        />
        <InfoRow className="py-0 text-[13px]" label="Dibayar" value={PAYMENT_MOCK.paidAt} />
        <InfoRow className="py-0 text-[13px]" label="Metode" value={methodLabel} />
        <InfoRow className="py-0 text-[13px]" label="Sisa premi" value={formatRupiah(target.remainingAfter)} />
      </dl>

      <div className="rounded-lg bg-[#F5F8FF] p-3 text-xs leading-normal text-info-foreground">
        {target.nextDueDate ? (
          <>
            Cicilan ke-{target.installmentNo + 1} sekarang terbuka, jatuh tempo{" "}
            <strong>{formatDate(target.nextDueDate)}</strong>.
          </>
        ) : (
          <>Seluruh cicilan premi ini sudah lunas. Terima kasih.</>
        )}
      </div>

      <DialogFooter className="mt-0 flex-nowrap gap-2.5">
        <Button
          variant="secondary"
          className="min-h-12 flex-1"
          onClick={() => toast.success(`Kuitansi cicilan ke-${target.installmentNo} diunduh`)}
        >
          Unduh kuitansi
        </Button>
        <Button asChild className="min-h-12 flex-1">
          <Link to="/">Ke beranda</Link>
        </Button>
      </DialogFooter>
    </>
  );
};

export default SuccessStep;
