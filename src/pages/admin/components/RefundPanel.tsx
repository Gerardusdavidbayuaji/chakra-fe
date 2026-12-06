import { useState } from "react";
import { X } from "lucide-react";

import { formatRupiah } from "@/utils/formatter";
import FormField from "@/components/form/FormField";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { UnappliedItem } from "@/pages/admin/mockData";

type propsRefundPanel = {
  item: UnappliedItem;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (values: { reference: string; note: string }) => void;
};

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between gap-3">
    <dt className="text-muted-foreground">{label}</dt>
    <dd className="font-semibold">{value}</dd>
  </div>
);

const RefundPanel = (props: propsRefundPanel) => {
  const { item, loading, onClose, onSubmit } = props;
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [touched, setTouched] = useState(false);

  const missing = !reference.trim();

  const handleSubmit = () => {
    setTouched(true);
    if (missing) return;
    onSubmit({ reference: reference.trim(), note: note.trim() });
  };

  return (
    <Card
      role="complementary"
      aria-labelledby="h-refund"
      className="flex min-w-0 flex-[1_1_320px] flex-col shadow-[0_8px_24px_rgba(16,32,64,0.08)]"
    >
      <div className="flex items-center justify-between border-b px-5 py-[18px]">
        <h2 id="h-refund" className="text-base font-bold">
          Refund pembayaran
        </h2>
        <button
          type="button"
          aria-label="Tutup panel"
          disabled={loading}
          onClick={onClose}
          className="flex size-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted disabled:opacity-50"
        >
          <X className="size-[18px]" strokeWidth={1.75} aria-hidden />
        </button>
      </div>

      <div className="flex flex-col gap-[18px] p-5">
        <dl className="flex flex-col gap-2 rounded-lg bg-[#F8FAFD] p-3.5 text-[13px]">
          <SummaryRow label="Nasabah" value={item.name} />
          <SummaryRow label="Order ID" value={item.orderId} />
          <SummaryRow label="Settle" value={item.at} />
          <div className="flex items-baseline justify-between gap-3 border-t pt-2">
            <dt className="font-semibold">Nominal refund</dt>
            <dd className="text-lg font-extrabold">{formatRupiah(item.amount)}</dd>
          </div>
        </dl>

        <p className="text-xs leading-normal text-subtle-foreground">
          Transfer dilakukan manual dari rekening perusahaan. Isi referensi setelah transfer berhasil; tindakan ini
          tidak bisa dibatalkan.
        </p>

        <FormField
          label="Referensi transfer"
          required
          error={touched && missing ? "Wajib diisi sebelum menyimpan." : undefined}
        >
          <Input
            placeholder="mis. BCA-TRF-20261206-0193"
            aria-required="true"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            onBlur={() => setTouched(true)}
            disabled={loading}
          />
        </FormField>

        <FormField label="Catatan (opsional)">
          <Textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} disabled={loading} className="leading-normal" />
        </FormField>
      </div>

      <div className="mt-auto flex justify-end gap-2 border-t px-5 py-4">
        <Button variant="secondary" className="rounded-lg px-4" disabled={loading} onClick={onClose}>
          Batal
        </Button>
        <Button className="rounded-lg px-4" loading={loading} onClick={handleSubmit}>
          Tandai sudah direfund
        </Button>
      </div>
    </Card>
  );
};

export default RefundPanel;
