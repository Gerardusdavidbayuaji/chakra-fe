import { useMemo, useState } from "react";
import { Plus, SearchX } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { formatRupiah } from "@/utils/formatter";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import Pagination from "@/components/data/Pagination";
import EmptyState from "@/components/feedback/EmptyState";
import ConfirmDialog from "@/components/feedback/ConfirmDialog";
import SearchInput from "@/components/form/SearchInput";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import PremiRowMenu, { type PremiMenuAction } from "@/pages/admin/components/PremiRowMenu";
import SegmentedTabs from "@/pages/admin/components/SegmentedTabs";
import { PREMI_ROWS, type PremiRow } from "@/pages/admin/mockData";

const PAGE_SIZE = 10;

const matchesStatus = (row: PremiRow, status: string) => {
  if (status === "all") return true;
  if (status === "active") return row.status === "active" || row.status === "overdue";
  return row.status === status;
};

const DaftarPremi = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState(PREMI_ROWS);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [reminder, setReminder] = useState("all");
  const [page, setPage] = useState(1);
  const [cancelTarget, setCancelTarget] = useState<PremiRow | null>(null);
  const [cancelling, setCancelling] = useState(false);

  const counts = useMemo(
    () => ({
      all: rows.length,
      active: rows.filter((r) => matchesStatus(r, "active")).length,
      overdue: rows.filter((r) => r.status === "overdue").length,
      completed: rows.filter((r) => r.status === "completed").length,
      cancelled: rows.filter((r) => r.status === "cancelled").length,
    }),
    [rows]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (!matchesStatus(r, status)) return false;
      if (reminder === "on" && r.reminder !== "rem_on") return false;
      if (reminder === "off" && r.reminder !== "rem_off") return false;
      if (!q) return true;
      return [r.name, r.email, r.id].some((v) => v.toLowerCase().includes(q));
    });
  }, [rows, search, status, reminder]);

  const lastPage = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, lastPage);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const update = (id: string, patch: (r: PremiRow) => PremiRow) =>
    setRows((prev) => prev.map((r) => (r.id === id ? patch(r) : r)));

  const handleAction = (action: PremiMenuAction, row: PremiRow) => {
    if (action === "detail") navigate(`/admin/premi/${row.id}`);
    if (action === "edit") toast.info(`Edit premi ${row.name}`, { description: "Halaman edit belum tersedia pada prototipe ini." });
    if (action === "cancel") setCancelTarget(row);
    if (action === "toggle-reminder") {
      const pausing = row.reminder === "rem_on";
      update(row.id, (r) => ({ ...r, reminder: pausing ? "rem_off" : "rem_on" }));
      toast.success(pausing ? "Pengingat dijeda" : "Pengingat dilanjutkan", { description: row.name });
    }
    if (action === "mark-paid") {
      update(row.id, (r) => ({ ...r, paid: Math.min(r.tenor, r.paid + 1), dueSub: `Cicilan ke-${Math.min(r.tenor, r.paid + 2)}` }));
      toast.success(`Cicilan ke-${row.paid + 1} ditandai lunas`, { description: row.name });
    }
  };

  const confirmCancel = (reason: string) => {
    if (!cancelTarget) return;
    setCancelling(true);
    window.setTimeout(() => {
      update(cancelTarget.id, (r) => ({ ...r, status: "cancelled", reminder: null, due: "—", dueSub: "Dibatalkan 6 Des 2026" }));
      toast.success("Premi dibatalkan", { description: `${cancelTarget.name} · ${reason}` });
      setCancelling(false);
      setCancelTarget(null);
    }, 700);
  };

  const columns: DataTableColumn<PremiRow>[] = [
    {
      key: "name",
      header: "Nasabah",
      className: "h-14",
      cell: (r) => (
        <Link
          to={`/admin/premi/${r.id}`}
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col gap-0.5 no-underline"
        >
          <span className="text-[13px] font-semibold text-foreground">{r.name}</span>
          <span className="text-xs font-normal text-muted-foreground">{r.email}</span>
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
              style={{ width: `${Math.round((r.paid / r.tenor) * 100)}%` }}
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
    {
      key: "status",
      header: "Status",
      cell: (r) => <Pill kind={r.status} />,
    },
    {
      key: "reminder",
      header: "Pengingat",
      cell: (r) => (r.reminder ? <Pill kind={r.reminder} /> : <span className="text-muted-foreground">—</span>),
    },
    {
      key: "menu",
      header: <span className="sr-only">Aksi</span>,
      align: "right",
      cell: (r) => <PremiRowMenu row={r} onAction={handleAction} />,
    },
  ];

  const tabs = [
    { value: "all", label: "Semua", count: counts.all },
    { value: "active", label: "Aktif", count: counts.active },
    { value: "overdue", label: "Terlambat", count: counts.overdue },
    { value: "completed", label: "Lunas", count: counts.completed },
    { value: "cancelled", label: "Dibatalkan", count: counts.cancelled },
  ];

  return (
    <AdminLayout active="premi" title="Daftar premi">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Cari nama, email, atau no. polis"
          className="min-w-[240px] flex-[1_1_300px] [&_input]:rounded-lg"
        />
        <SegmentedTabs
          ariaLabel="Filter status"
          items={tabs}
          value={status}
          onChange={(v) => {
            setStatus(v);
            setPage(1);
          }}
        />
        <div className="flex items-center gap-2 text-[13px] text-subtle-foreground">
          <span id="lbl-reminder">Pengingat</span>
          <Select
            value={reminder}
            onValueChange={(v) => {
              setReminder(v);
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
        <Button asChild className="rounded-lg px-4">
          <Link to="/admin/premi/baru">
            <Plus strokeWidth={2} aria-hidden />
            Buat premi
          </Link>
        </Button>
      </div>

      <Card role="region" aria-label="Tabel premi" className="overflow-hidden">
        <DataTable
          className="min-w-0 rounded-none border-0 shadow-none [&_table]:min-w-[1000px] [&_table]:text-[13px] [&_td]:px-3.5 [&_td]:py-2 [&_th]:px-3.5 [&_th]:text-[12px]"
          columns={columns}
          rows={pageRows}
          rowKey={(r) => r.id}
          empty={
            <EmptyState
              icon={SearchX}
              title="Tidak ada premi yang cocok"
              description="Ubah kata kunci atau filter untuk melihat premi lain."
            />
          }
        />
        <Pagination
          className="border-t px-[18px] py-3.5"
          page={currentPage}
          pageSize={PAGE_SIZE}
          total={filtered.length}
          onPageChange={setPage}
          unit="premi"
        />
      </Card>

      <ConfirmDialog
        open={cancelTarget !== null}
        onOpenChange={(open) => !open && setCancelTarget(null)}
        title="Batalkan premi?"
        description={
          cancelTarget && (
            <>
              Premi {cancelTarget.name} ({cancelTarget.id}) akan dibatalkan. Cicilan yang belum dibayar tidak akan
              ditagih lagi dan pengingat dihentikan. Tindakan ini tidak dapat diurungkan.
            </>
          )
        }
        confirmLabel="Batalkan premi"
        cancelLabel="Kembali"
        reasonLabel="Alasan pembatalan"
        loading={cancelling}
        onConfirm={confirmCancel}
      />
    </AdminLayout>
  );
};

export default DaftarPremi;
