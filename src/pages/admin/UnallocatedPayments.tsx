import { useState } from "react";
import { History, Inbox } from "lucide-react";
import { toast } from "sonner";

import { formatRupiah } from "@/utils/formatter";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import Pagination from "@/components/data/Pagination";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import RefundPanel from "@/pages/admin/components/RefundPanel";
import SegmentedTabs from "@/pages/admin/components/SegmentedTabs";
import { NOT_YET_CONNECTED, toUnappliedItem, type UnappliedItem } from "@/pages/admin/helpers";
import { useUnappliedPayments } from "@/utils/hooks/payments/use-payment-queries";

const PAGE_SIZE = 20;

const notYet = () => toast.info(NOT_YET_CONNECTED.title, { description: NOT_YET_CONNECTED.description });

const UnallocatedPaymentsPage = () => {
  const [tab, setTab] = useState("open");
  const [page, setPage] = useState(1);
  const [refundId, setRefundId] = useState<string>();

  const paymentsQuery = useUnappliedPayments({ page, size: PAGE_SIZE });
  const items = (paymentsQuery.data?.data ?? []).map(toUnappliedItem);
  const total = paymentsQuery.data?.count ?? 0;
  const refundItem = items.find((i) => i.id === refundId);
  const pageHeld = items.reduce((sum, i) => sum + i.amount, 0);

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
          <Pill kind={r.premiumStatusPill} size="sm" />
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
              onClick={notYet}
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
    <AdminLayout active="unallocated" title="Pembayaran belum teralokasi">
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
                  {total}
                </span>
              ),
            },
            { value: "history", label: "Riwayat" },
          ]}
        />
        <span className="text-[13px] text-muted-foreground">
          Pembayaran Midtrans yang settle tetapi ditolak alokasi otomatis.
          {items.length > 0 && (
            <>
              {" "}
              Total di halaman ini <strong className="text-foreground">{formatRupiah(pageHeld)}</strong>
            </>
          )}
        </span>
      </div>

      {tab === "open" ? (
        <div className="flex flex-wrap items-start gap-5">
          <Card role="region" aria-label="Antrean pembayaran" className="min-w-0 flex-[2.2_1_620px] overflow-hidden">
            {paymentsQuery.isError ? (
              <ErrorState
                title="Gagal memuat antrean"
                description={paymentsQuery.error.message}
                onRetry={() => void paymentsQuery.refetch()}
              />
            ) : (
              <>
                <DataTable
                  className="rounded-none border-0 shadow-none [&_table]:min-w-[760px] [&_table]:text-[13px] [&_td]:p-3.5 [&_th]:px-3.5 [&_th]:text-xs"
                  columns={columns}
                  rows={items}
                  rowKey={(r) => r.id}
                  loading={paymentsQuery.isPending}
                  selectedKey={refundId}
                  empty={
                    <EmptyState
                      icon={Inbox}
                      title="Antrean kosong"
                      description="Semua pembayaran sudah dialokasikan atau direfund."
                    />
                  }
                />
                {total > PAGE_SIZE && (
                  <Pagination
                    className="border-t px-[18px] py-3.5"
                    page={page}
                    pageSize={PAGE_SIZE}
                    total={total}
                    onPageChange={setPage}
                    unit="pembayaran"
                  />
                )}
              </>
            )}
          </Card>
          {refundItem && (
            <RefundPanel
              key={refundItem.id}
              item={refundItem}
              onClose={() => setRefundId(undefined)}
              onSubmit={notYet}
            />
          )}
        </div>
      ) : (
        // TODO(api): belum ada endpoint riwayat pembayaran yang sudah dialokasikan/direfund
        <Card>
          <EmptyState
            icon={History}
            title="Riwayat belum tersedia"
            description="Endpoint riwayat alokasi dan refund belum ada di chakra-be."
          />
        </Card>
      )}
    </AdminLayout>
  );
};

export default UnallocatedPaymentsPage;
