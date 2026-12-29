import { useState } from "react";
import { Plus, SearchX } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { formatRupiah } from "@/utils/formatter";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import Pagination from "@/components/data/Pagination";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import PremiumRowMenu, { type PremiumMenuAction } from "@/pages/admin/components/PremiumRowMenu";
import SegmentedTabs from "@/pages/admin/components/SegmentedTabs";
import { NOT_YET_CONNECTED, toPremiumRow, type PremiumRow } from "@/pages/admin/helpers";
import { usePremiums } from "@/utils/hooks/premiums/use-premium-queries";
import { useUserDirectory } from "@/utils/hooks/users/use-user-queries";
import { gridifyAnd } from "@/utils/config";
import type { PremiumStatus } from "@/utils/apis/premiums";

const PAGE_SIZE = 10;

type StatusTab = "all" | PremiumStatus;
type ReminderFilter = "all" | "on" | "off";

const statusFilter = (status: StatusTab) => (status === "all" ? undefined : `status=${status}`);

const PremiumListPage = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<StatusTab>("all");
  const [reminder, setReminder] = useState<ReminderFilter>("all");
  const [page, setPage] = useState(1);

  const filters = gridifyAnd(
    statusFilter(status),
    reminder === "on" && "remindersPaused=false",
    reminder === "off" && "remindersPaused=true",
  );
  const premiumsQuery = usePremiums({ page, size: PAGE_SIZE, filters, sort: "createdAt desc" });
  const usersQuery = useUserDirectory();

  // Jumlah per tab: size=1 cukup karena hanya butuh `count`
  const countAll = usePremiums({ size: 1 }).data?.count;
  const countActive = usePremiums({ size: 1, filters: statusFilter("Active") }).data?.count;
  const countCompleted = usePremiums({ size: 1, filters: statusFilter("Completed") }).data?.count;
  const countCancelled = usePremiums({ size: 1, filters: statusFilter("Cancelled") }).data?.count;

  const rows = (premiumsQuery.data?.data ?? []).map((p) => toPremiumRow(p, usersQuery.data));

  const handleAction = (action: PremiumMenuAction, row: PremiumRow) => {
    if (action === "detail") navigate(`/admin/premiums/${row.id}`);
    else toast.info(NOT_YET_CONNECTED.title, { description: NOT_YET_CONNECTED.description });
  };

  const columns: DataTableColumn<PremiumRow>[] = [
    {
      key: "name",
      header: "Nasabah",
      className: "h-14",
      cell: (r) => (
        <Link
          to={`/admin/premiums/${r.id}`}
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col gap-0.5 no-underline"
        >
          <span className="text-[13px] font-semibold text-foreground">{r.name}</span>
          <span className="text-xs font-normal text-muted-foreground">
            {r.email} · {r.code}
          </span>
        </Link>
      ),
    },
    { key: "total", header: "Total", align: "right", className: "whitespace-nowrap font-semibold", cell: (r) => formatRupiah(r.total) },
    { key: "tenor", header: "Tenor", align: "right", className: "whitespace-nowrap text-subtle-foreground", cell: (r) => `${r.tenor} bln` },
    {
      key: "progress",
      header: "Progres",
      cell: (r) => (
        <span className="flex items-center gap-2">
          <span
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={r.tenor}
            aria-valuenow={r.paid}
            aria-label={`${r.paid} dari ${r.tenor} cicilan lunas`}
            className="flex h-1.5 w-[72px] overflow-hidden rounded-full bg-[#EEF2F8]"
          >
            <span
              className={cn(
                r.status === "completed" ? "bg-success-foreground" : r.status === "cancelled" ? "bg-[#98A2B3]" : "bg-primary"
              )}
              style={{ width: `${r.tenor > 0 ? Math.round((r.paid / r.tenor) * 100) : 0}%` }}
            />
          </span>
          <span className="whitespace-nowrap text-xs font-semibold text-subtle-foreground">
            {r.paid}/{r.tenor}
          </span>
        </span>
      ),
    },
    {
      key: "due",
      header: "Jatuh tempo berikutnya",
      cell: (r) => (
        <span className="flex flex-col gap-0.5 whitespace-nowrap">
          <span
            className={cn("font-semibold", r.status === "overdue" ? "text-danger-foreground" : r.due === "—" && "text-muted-foreground")}
          >
            {r.due}
          </span>
          <span className="text-xs text-muted-foreground">{r.dueSub}</span>
        </span>
      ),
    },
    { key: "status", header: "Status", cell: (r) => <Pill kind={r.status} /> },
    {
      key: "reminder",
      header: "Pengingat",
      cell: (r) => (r.reminder ? <Pill kind={r.reminder} /> : <span className="text-muted-foreground">—</span>),
    },
    {
      key: "menu",
      header: <span className="sr-only">Aksi</span>,
      align: "right",
      cell: (r) => <PremiumRowMenu row={r} onAction={handleAction} />,
    },
  ];

  const tabs = [
    { value: "all", label: "Semua", count: countAll },
    { value: "Active", label: "Aktif", count: countActive },
    { value: "Completed", label: "Lunas", count: countCompleted },
    { value: "Cancelled", label: "Dibatalkan", count: countCancelled },
  ];

  return (
    <AdminLayout active="premiums" title="Daftar premi">
      <div className="flex flex-wrap items-center gap-3">
        <SegmentedTabs
          ariaLabel="Filter status"
          items={tabs}
          value={status}
          onChange={(v) => {
            setStatus(v as StatusTab);
            setPage(1);
          }}
        />
        <div className="flex items-center gap-2 text-[13px] text-subtle-foreground">
          <span id="lbl-reminder">Pengingat</span>
          <Select
            value={reminder}
            onValueChange={(v) => {
              setReminder(v as ReminderFilter);
              setPage(1);
            }}
          >
            <SelectTrigger aria-labelledby="lbl-reminder" className="w-[124px] rounded-lg text-[13px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua</SelectItem>
              <SelectItem value="on">Aktif</SelectItem>
              <SelectItem value="off">Dijeda</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button asChild className="ml-auto rounded-lg px-4">
          <Link to="/admin/premiums/new">
            <Plus strokeWidth={2} aria-hidden />
            Buat premi
          </Link>
        </Button>
      </div>

      <Card role="region" aria-label="Tabel premi" className="overflow-hidden">
        {premiumsQuery.isError ? (
          <ErrorState
            title="Gagal memuat premi"
            description={premiumsQuery.error.message}
            onRetry={() => void premiumsQuery.refetch()}
          />
        ) : (
          <>
            <DataTable
              className="min-w-0 rounded-none border-0 shadow-none [&_table]:min-w-[1000px] [&_table]:text-[13px] [&_td]:px-3.5 [&_td]:py-2 [&_th]:px-3.5 [&_th]:text-[12px]"
              columns={columns}
              rows={rows}
              rowKey={(r) => r.id}
              loading={premiumsQuery.isPending}
              skeletonRows={PAGE_SIZE}
              empty={
                <EmptyState
                  icon={SearchX}
                  title="Tidak ada premi yang cocok"
                  description="Ubah filter untuk melihat premi lain."
                />
              }
            />
            <Pagination
              className="border-t px-[18px] py-3.5"
              page={page}
              pageSize={PAGE_SIZE}
              total={premiumsQuery.data?.count ?? 0}
              onPageChange={setPage}
              unit="premi"
            />
          </>
        )}
      </Card>
    </AdminLayout>
  );
};

export default PremiumListPage;
