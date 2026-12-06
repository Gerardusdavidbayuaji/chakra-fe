import { useState } from "react";
import { Inbox } from "lucide-react";
import { toast } from "sonner";

import { formatRupiah } from "@/utils/formatter";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import EmptyState from "@/components/feedback/EmptyState";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import DoneList from "@/pages/admin/components/DoneList";
import RefundPanel from "@/pages/admin/components/RefundPanel";
import SegmentedTabs from "@/pages/admin/components/SegmentedTabs";
import { DONE_ITEMS, UNAPPLIED_ITEMS, type DoneItem, type UnappliedItem } from "@/pages/admin/mockData";

const NOW_LABEL = "6 Des 2026, 16.40";
const HISTORY_BASE = 24;

const BelumTeralokasi = () => {
  const [tab, setTab] = useState("open");
  const [items, setItems] = useState(UNAPPLIED_ITEMS);
  const [done, setDone] = useState(DONE_ITEMS);
  const [refundId, setRefundId] = useState<string>();
  const [refunding, setRefunding] = useState(false);

  const refundItem = items.find((i) => i.id === refundId);
  const totalHeld = items.reduce((sum, i) => sum + i.amount, 0);
  const resolvedExtra = done.length - DONE_ITEMS.length;

  const resolve = (item: UnappliedItem, entry: Omit<DoneItem, "id" | "name" | "amount">) => {
    setItems((prev) => prev.filter((i) => i.id !== item.id));
    setDone((prev) => [
      { id: `done-${item.id}`, name: item.name, amount: formatRupiah(item.amount), ...entry },
      ...prev,
    ]);
  };

  const allocate = (item: UnappliedItem) => {
    resolve(item, {
      kind: "allocated",
      detail: `Ke ${item.allocateTo}`,
      meta: `${NOW_LABEL} · Dimas Prasetyo`,
    });
    toast.success("Pembayaran dialokasikan", { description: `${item.name} · ${formatRupiah(item.amount)} ke ${item.allocateTo}` });
  };

  const submitRefund = (item: UnappliedItem, values: { reference: string; note: string }) => {
    setRefunding(true);
    window.setTimeout(() => {
      resolve(item, {
        kind: "refunded",
        detail: `Ref ${values.reference}`,
        meta: `${NOW_LABEL} · Dimas Prasetyo${values.note ? ` · "${values.note}"` : ""}`,
      });
      toast.success("Pembayaran ditandai sudah direfund", { description: `${item.name} · ${formatRupiah(item.amount)}` });
      setRefunding(false);
      setRefundId(undefined);
    }, 700);
  };

  const columns: DataTableColumn<UnappliedItem>[] = [
    {
      key: "name",
      header: "Nasabah",
      className: "relative align-top",
      cell: (r) => (
        <>
          {r.id === refundId && <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-primary" />}
          <span className="flex flex-col gap-0.5">
            <span className="font-semibold">{r.name}</span>
            <span className="text-xs text-muted-foreground">{r.email}</span>
          </span>
        </>
      ),
    },
    {
      key: "inst",
      header: "Cicilan · status premi",
      className: "align-top",
      cell: (r) => (
        <span className="flex flex-col items-start gap-1.5">
          <span className="whitespace-nowrap font-semibold">{r.installment}</span>
          <Pill kind={r.premiStatus} size="sm" />
        </span>
      ),
    },
    {
      key: "amount",
      header: "Nominal · settle",
      align: "right",
      className: "align-top",
      cell: (r) => (
        <span className="flex flex-col gap-0.5">
          <span className="whitespace-nowrap text-sm font-bold">{formatRupiah(r.amount)}</span>
          <span className="whitespace-nowrap text-xs text-muted-foreground">{r.at}</span>
        </span>
      ),
    },
    { key: "reason", header: "Alasan ditolak", className: "align-top", cell: (r) => <Pill kind={r.reason} /> },
    {
      key: "action",
      header: "Aksi",
      align: "right",
      className: "w-[220px] align-top",
      cell: (r) => (
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex gap-1.5">
            <Button
              size="sm"
              className="rounded-md"
              disabled={!r.canAllocate}
              aria-describedby={`why-${r.id}`}
              onClick={() => allocate(r)}
            >
              Alokasikan
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className={r.id === refundId ? "rounded-md border-primary bg-primary-50" : "rounded-md"}
              onClick={() => setRefundId(r.id)}
            >
              Refund
            </Button>
          </div>
          <span
            id={`why-${r.id}`}
            className={`max-w-[210px] text-right text-[11px] leading-[1.4] ${r.canAllocate ? "text-subtle-foreground" : "text-warning-foreground"}`}
          >
            {r.why}
          </span>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout active="teralokasi" title="Pembayaran belum teralokasi">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedTabs
          mode="tablist"
          ariaLabel="Antrean"
          value={tab}
          onChange={setTab}
          items={[
            {
              value: "open",
              label: "Perlu tindakan",
              count: (
                <span className="ml-1 rounded-full bg-warning px-[7px] py-px text-xs text-warning-foreground">
                  {items.length}
                </span>
              ),
            },
            { value: "history", label: "Riwayat", count: HISTORY_BASE + resolvedExtra },
          ]}
        />
        <span className="text-[13px] text-muted-foreground">
          Pembayaran Midtrans yang settle tetapi ditolak alokasi otomatis. Total{" "}
          <strong className="text-foreground">{formatRupiah(totalHeld)}</strong>
        </span>
      </div>

      {tab === "open" ? (
        <>
          <div className="flex flex-wrap items-start gap-5">
            <Card role="region" aria-label="Antrean pembayaran" className="min-w-0 flex-[2.2_1_620px] overflow-hidden">
              <DataTable
                className="rounded-none border-0 shadow-none [&_table]:min-w-[760px] [&_table]:text-[13px] [&_td]:p-3.5 [&_th]:px-3.5 [&_th]:text-xs"
                columns={columns}
                rows={items}
                rowKey={(r) => r.id}
                selectedKey={refundId}
                empty={
                  <EmptyState
                    icon={Inbox}
                    title="Antrean kosong"
                    description="Semua pembayaran sudah dialokasikan atau direfund."
                  />
                }
              />
            </Card>
            {refundItem && (
              <RefundPanel
                key={refundItem.id}
                item={refundItem}
                loading={refunding}
                onClose={() => setRefundId(undefined)}
                onSubmit={(values) => submitRefund(refundItem, values)}
              />
            )}
          </div>
          <DoneList
            title="Baru diselesaikan"
            items={done.slice(0, 4)}
            linkLabel="Lihat semua riwayat"
            onLinkClick={() => setTab("history")}
          />
        </>
      ) : (
        <DoneList title="Riwayat" items={done} />
      )}
    </AdminLayout>
  );
};

export default BelumTeralokasi;
