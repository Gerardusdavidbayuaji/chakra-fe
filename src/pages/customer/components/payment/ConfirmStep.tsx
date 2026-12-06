import { Clock, CreditCard } from "lucide-react";

import { formatDate, formatRupiah } from "@/utils/formatter";
import InfoRow from "@/components/data/InfoRow";
import { Button } from "@/components/ui/button";
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PAYMENT_MOCK } from "@/pages/customer/mockData";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";

type propsConfirmStep = {
  target: PaymentTarget;
  loading: boolean;
  onCancel: () => void;
  onSubmit: () => void;
};

const ConfirmStep = (props: propsConfirmStep) => {
  const { target, loading, onCancel, onSubmit } = props;

  return (
    <>
      <span className="flex size-11 items-center justify-center rounded-lg bg-info text-info-foreground">
        <CreditCard className="size-[22px]" strokeWidth={1.5} aria-hidden />
      </span>
      <DialogHeader className="gap-1">
        <DialogTitle className="text-lg font-bold">Bayar cicilan ke-{target.installmentNo}</DialogTitle>
        <DialogDescription className="text-[13px] text-muted-foreground">
          {target.premiumName} · {target.polisNo}
        </DialogDescription>
      </DialogHeader>

      <dl className="flex flex-col gap-2.5">
        <InfoRow className="py-0 text-[13px]" label="Jatuh tempo" value={formatDate(target.dueDate)} />
        <InfoRow className="py-0 text-[13px]" label="Nominal cicilan" value={formatRupiah(target.amount)} />
        <div className="flex items-baseline justify-between border-t border-[#EEF2F8] pt-3">
          <dt className="text-[13px] font-semibold">Total dibayar</dt>
          <dd className="text-[22px] font-extrabold">{formatRupiah(target.amount)}</dd>
        </div>
      </dl>

      <div className="flex gap-2.5 rounded-lg bg-[#F5F8FF] p-3 text-xs leading-normal text-info-foreground">
        <Clock className="mt-px size-4 shrink-0" strokeWidth={1.75} aria-hidden />
        <span>
          Link berlaku 24 jam, sampai <strong>{PAYMENT_MOCK.linkValidUntil}</strong>. Metode pembayaran dipilih di
          halaman Midtrans.
        </span>
      </div>

      <DialogFooter className="mt-0 flex-nowrap gap-2.5">
        <Button variant="secondary" className="min-h-12 flex-1" disabled={loading} onClick={onCancel}>
          Batal
        </Button>
        <Button className="min-h-12 flex-[1.6]" loading={loading} onClick={onSubmit}>
          {loading ? "Membuat link…" : "Lanjut ke pembayaran"}
        </Button>
      </DialogFooter>
    </>
  );
};

export default ConfirmStep;
