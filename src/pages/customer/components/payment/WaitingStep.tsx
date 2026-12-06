import { Copy } from "lucide-react";
import { toast } from "sonner";

import { formatRupiah } from "@/utils/formatter";
import InfoRow from "@/components/data/InfoRow";
import { Button } from "@/components/ui/button";
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { PAYMENT_MOCK } from "@/pages/customer/mockData";
import StepIcon from "@/pages/customer/components/payment/StepIcon";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";

type propsWaitingStep = {
  target: PaymentTarget;
  checking: boolean;
  onReopen: () => void;
  onCheck: () => void;
};

const WaitingStep = (props: propsWaitingStep) => {
  const { target, checking, onReopen, onCheck } = props;

  const copyVa = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_MOCK.vaNumber.replace(/\s/g, ""));
      toast.success("Nomor VA disalin");
    } catch {
      toast.error("Nomor VA tidak dapat disalin");
    }
  };

  return (
    <>
      <StepIcon className="bg-info">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-[26px] animate-spin">
          <circle cx="12" cy="12" r="9" stroke="#C9D8FA" strokeWidth="2.5" />
          <path d="M21 12a9 9 0 0 0-9-9" stroke="#1F5FE0" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </StepIcon>
      <DialogHeader className="gap-1.5 pr-0">
        <DialogTitle className="text-lg font-bold">Menunggu konfirmasi pembayaran</DialogTitle>
        <DialogDescription className="text-[13px] leading-[1.55] text-subtle-foreground">
          Selesaikan transfer ke nomor Virtual Account di bawah. Status diperbarui otomatis begitu Midtrans
          mengonfirmasi.
        </DialogDescription>
      </DialogHeader>

      <dl className="flex flex-col gap-2.5 rounded-lg border p-3.5">
        <InfoRow className="py-0 text-[13px]" label="Metode" value="BCA Virtual Account" />
        <InfoRow
          className="items-center py-0 text-[13px]"
          label="Nomor VA"
          value={
            <span className="flex items-center gap-1.5 font-bold tracking-[0.02em]">
              {PAYMENT_MOCK.vaNumber}
              <button
                type="button"
                aria-label="Salin nomor VA"
                onClick={copyVa}
                className="flex size-8 items-center justify-center rounded-[8px] bg-muted text-primary hover:bg-primary-50"
              >
                <Copy className="size-[15px]" strokeWidth={1.75} aria-hidden />
              </button>
            </span>
          }
        />
        <InfoRow className="py-0 text-[13px]" label="Nominal" value={formatRupiah(target.amount)} />
        <InfoRow className="py-0 text-[13px]" label="Berlaku sampai" value={PAYMENT_MOCK.linkValidUntilShort} />
      </dl>

      <DialogFooter className="mt-0 flex-nowrap gap-2.5">
        <Button variant="secondary" className="min-h-12 flex-1" disabled={checking} onClick={onReopen}>
          Buka lagi Midtrans
        </Button>
        <Button variant="tonal" className="min-h-12 flex-1" loading={checking} onClick={onCheck}>
          Cek status
        </Button>
      </DialogFooter>
    </>
  );
};

export default WaitingStep;
