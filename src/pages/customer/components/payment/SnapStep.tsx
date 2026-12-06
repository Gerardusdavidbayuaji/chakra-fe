import { ChevronRight, Circle, Lock, X } from "lucide-react";

import { formatRupiah } from "@/utils/formatter";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PAYMENT_MOCK, SNAP_METHODS, type SnapMethodId } from "@/pages/customer/mockData";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";

type propsSnapStep = {
  target: PaymentTarget;
  onSelect: (method: SnapMethodId) => void;
  onClose: () => void;
};

/** Tiruan popup Midtrans Snap; area ini milik Midtrans pada aplikasi sebenarnya. */
const SnapStep = (props: propsSnapStep) => {
  const { target, onSelect, onClose } = props;

  return (
    <>
      <DialogTitle className="sr-only">Popup Midtrans Snap (tiruan)</DialogTitle>
      <DialogDescription className="sr-only">
        Pilih metode pembayaran. Ini hanya tiruan tampilan Midtrans Snap.
      </DialogDescription>

      <div className="flex items-center justify-between border-b px-[18px] py-4">
        <span className="flex items-center gap-2 text-sm font-bold">
          <span className="flex size-[26px] items-center justify-center rounded-[8px] bg-primary">
            <Circle className="size-4 text-white" strokeWidth={2} aria-hidden />
          </span>
          Chakra
        </span>
        <span className="flex items-center gap-2">
          <span className="text-[11px] text-muted-foreground">{target.invoiceNo}</span>
          <button
            type="button"
            aria-label="Tutup popup pembayaran"
            onClick={onClose}
            className="flex size-7 items-center justify-center rounded-sm text-muted-foreground hover:bg-muted"
          >
            <X className="size-4" aria-hidden />
          </button>
        </span>
      </div>

      <div className="flex items-end justify-between bg-[#F8FAFD] px-[18px] py-4">
        <span className="flex flex-col gap-0.5">
          <span className="text-[11px] text-muted-foreground">Total</span>
          <span className="text-xl font-extrabold">{formatRupiah(target.amount)}</span>
        </span>
        <span className="text-[11px] font-semibold text-warning-foreground">
          Bayar dalam {PAYMENT_MOCK.countdown}
        </span>
      </div>

      <div className="px-[18px] pb-1 pt-2.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-muted-foreground">
        Pilih metode
      </div>
      <ul className="flex flex-col">
        {SNAP_METHODS.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => onSelect(m.id)}
              className="mx-2.5 flex min-h-[52px] w-[calc(100%-20px)] items-center justify-between gap-2.5 border-b border-[#EEF2F8] px-2 text-left hover:bg-muted"
            >
              <span className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold">{m.title}</span>
                <span className="text-[11px] text-muted-foreground">{m.subtitle}</span>
              </span>
              <ChevronRight className="size-4 text-muted-foreground" strokeWidth={1.75} aria-hidden />
            </button>
          </li>
        ))}
      </ul>

      <div className="flex-1" />
      <div className="flex items-center gap-1.5 border-t px-[18px] py-3 text-[11px] text-muted-foreground">
        <Lock className="size-[13px]" strokeWidth={1.75} aria-hidden />
        Diproses oleh Midtrans
      </div>
    </>
  );
};

export default SnapStep;
