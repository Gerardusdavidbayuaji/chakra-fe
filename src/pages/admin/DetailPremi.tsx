import { useState } from "react";
import { Ban, Lock, Pause, Pencil, Play, SearchX } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { formatRupiah } from "@/utils/formatter";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import ConfirmDialog from "@/components/feedback/ConfirmDialog";
import EmptyState from "@/components/feedback/EmptyState";
import Avatar from "@/components/ui/Avatar";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import ActivityLog from "@/pages/admin/components/ActivityLog";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import { getPremiDetail, type DetailInstallment, type PremiDetail } from "@/pages/admin/mockData";

const NOW_LABEL = "6 Des 2026, 16.40";

const DetailPremi = () => {
  const { id = "" } = useParams();
  const [initial] = useState(() => getPremiDetail(id));

  if (!initial) {
    return (
      <AdminLayout active="premi" title="Premi tidak ditemukan" crumb={{ label: "Daftar premi", to: "/admin/premi" }}>
        <Card>
          <EmptyState
            icon={SearchX}
            title="Premi tidak ditemukan"
            description={`Tidak ada premi dengan nomor ${id}.`}
            action={
              <Button asChild variant="secondary">
                <Link to="/admin/premi">Kembali ke daftar premi</Link>
              </Button>
            }
          />
        </Card>
      </AdminLayout>
    );
  }

  return <DetailContent key={initial.id} initial={initial} />;
};

type propsDetailContent = { initial: PremiDetail };

const DetailContent = (props: propsDetailContent) => {
  const { initial } = props;
  const [detail, setDetail] = useState(initial);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const paidCount = detail.installments.filter((i) => i.status === "paid").length;
  const nextIndex = detail.cancelled ? -1 : detail.installments.findIndex((i) => i.status === "pending");
  const nextNo = nextIndex >= 0 ? detail.installments[nextIndex].no : null;
  const remaining = detail.installments.filter((i) => i.status === "pending").reduce((sum, i) => sum + i.amount, 0);
  const locked = Boolean(detail.lock) && !detail.cancelled;
  const done = paidCount === detail.tenor;

  const markPaid = (no: number) => {
    setDetail((d) => ({
      ...d,
      lock: undefined,
      installments: d.installments.map((i) =>
        i.no === no ? { ...i, status: "paid", hasLink: false, paidAt: NOW_LABEL, via: "Manual · Dimas Prasetyo", ref: "—" } : i
      ),
      activity: [
        {
          title: `Cicilan ke-${no} ditandai lunas manual`,
          meta: `${NOW_LABEL} · Dimas Prasetyo`,
          tone: "success",
        },
        ...d.activity,
      ],
    }));
    toast.success(`Cicilan ke-${no} ditandai lunas`, { description: detail.name });
  };

  const toggleReminder = () => {
    const pausing = detail.reminderOn;
    setDetail((d) => ({
      ...d,
      reminderOn: !pausing,
      activity: [
        { title: pausing ? "Pengingat Telegram dijeda" : "Pengingat Telegram dilanjutkan", meta: `${NOW_LABEL} · Dimas Prasetyo`, tone: "neutral" },
        ...d.activity,
      ],
    }));
    toast.success(pausing ? "Pengingat dijeda" : "Pengingat dilanjutkan");
  };

  const confirmCancel = (reason: string) => {
    setCancelling(true);
    window.setTimeout(() => {
      setDetail((d) => ({
        ...d,
        cancelled: true,
        reminderOn: false,
        activity: [{ title: "Premi dibatalkan", meta: `${NOW_LABEL} · Dimas Prasetyo · "${reason}"`, tone: "danger" }, ...d.activity],
      }));
      toast.success("Premi dibatalkan", { description: detail.name });
      setCancelling(false);
      setCancelOpen(false);
    }, 700);
  };

  const facts = [
    { k: "Total premi", v: formatRupiah(detail.total) },
    { k: "Tenor", v: `${detail.tenor} bulan` },
    { k: "Jatuh tempo", v: `Tgl ${detail.dueDay}` },
    { k: "Masa tenggang", v: `${detail.grace} hari` },
    { k: "Mulai", v: detail.start },
    { k: "Lunas", v: `${paidCount} dari ${detail.tenor}` },
    { k: "Sisa", v: formatRupiah(detail.cancelled ? 0 : remaining), primary: true },
  ];

  const columns: DataTableColumn<DetailInstallment>[] = [
    {
      key: "no",
      header: "No.",
      className: "relative h-[52px] w-16 pl-5 font-semibold text-subtle-foreground",
      cell: (r) => (
        <>
          {r.no === nextNo && <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] bg-primary" />}
          {r.no}
        </>
      ),
    },
    { key: "due", header: "Jatuh tempo", className: "whitespace-nowrap font-semibold", cell: (r) => r.due },
    { key: "amount", header: "Nominal", align: "right", className: "whitespace-nowrap font-semibold", cell: (r) => formatRupiah(r.amount) },
    {
      key: "status",
      header: "Status",
      cell: (r) => (
        <span className="flex items-center gap-1.5">
          <Pill kind={r.status === "paid" ? "paid" : "pending"} />
          {r.hasLink && <Pill kind="link_active" />}
        </span>
      ),
    },
    {
      key: "paidAt",
      header: "Dibayar pada",
      cell: (r) => (
        <span className="flex flex-col gap-0.5 whitespace-nowrap">
          <span>{r.paidAt}</span>
          {r.via && <span className="text-xs text-muted-foreground">{r.via}</span>}
        </span>
      ),
    },
    {
      key: "action",
      header: "Aksi / ref.",
      align: "right",
      className: "pr-5",
      cell: (r) => {
        if (r.status === "paid") return <span className="text-xs text-muted-foreground">{r.ref}</span>;
        if (r.no === nextNo) {
          return (
            <Button
              variant="secondary"
              size="sm"
              className="rounded-md border-primary font-bold text-primary hover:bg-primary-50"
              onClick={() => markPaid(r.no)}
            >
              Tandai lunas
            </Button>
          );
        }
        const reason = detail.cancelled ? "Premi sudah dibatalkan" : `Tandai cicilan ke-${nextNo} terlebih dahulu`;
        return (
          <Tooltip>
            <TooltipTrigger asChild>
              <span tabIndex={0} className="inline-flex rounded-md" aria-label={`Tandai lunas terkunci. ${reason}`}>
                <Button variant="secondary" size="sm" disabled className="rounded-md">
                  <Lock aria-hidden />
                  Tandai lunas
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>{reason}</TooltipContent>
          </Tooltip>
        );
      },
    },
  ];

  return (
    <AdminLayout
      active="premi"
      title={`${detail.id} · ${detail.name}`}
      crumb={{ label: "Daftar premi", to: "/admin/premi" }}
      className="gap-5"
    >
      <Card role="region" aria-label="Ringkasan premi" className="flex flex-col gap-5 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Avatar name={detail.name} size="lg" />
            <div className="flex flex-col gap-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-lg font-bold">{detail.product}</span>
                {detail.cancelled ? (
                  <Pill kind="cancelled" />
                ) : done ? (
                  <Pill kind="completed" />
                ) : (
                  <>
                    <Pill kind="active" />
                    <Pill kind={detail.reminderOn ? "rem_on" : "rem_off"} label={detail.reminderOn ? "Pengingat aktif" : "Pengingat dijeda"} />
                  </>
                )}
              </span>
              <span className="text-[13px] text-muted-foreground">
                {detail.name} · {detail.email} · Telegram {detail.telegramLinked ? "terhubung" : "belum terhubung"}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              className="rounded-lg px-3.5"
              aria-describedby={locked ? "lock-msg" : undefined}
              disabled={detail.cancelled}
              onClick={() =>
                locked
                  ? toast.error("Tidak dapat diubah", { description: "Link pembayaran sudah dibuat." })
                  : toast.info("Edit premi", { description: "Halaman edit belum tersedia pada prototipe ini." })
              }
            >
              <Pencil strokeWidth={1.5} aria-hidden />
              Edit
            </Button>
            <Button
              variant="secondary"
              className="rounded-lg px-3.5"
              disabled={detail.cancelled || done}
              onClick={toggleReminder}
            >
              {detail.reminderOn ? <Pause strokeWidth={1.75} aria-hidden /> : <Play strokeWidth={1.75} aria-hidden />}
              {detail.reminderOn ? "Jeda pengingat" : "Lanjutkan pengingat"}
            </Button>
            <Button
              variant="destructiveOutline"
              className="rounded-lg px-3.5"
              disabled={detail.cancelled || done}
              onClick={() => setCancelOpen(true)}
            >
              <Ban strokeWidth={1.5} aria-hidden />
              Batalkan premi
            </Button>
          </div>
        </div>

        {locked && detail.lock && (
          <div id="lock-msg" role="alert" className="flex items-start gap-3 rounded-lg bg-warning px-4 py-3.5 text-[#6B4100]">
            <Lock className="mt-0.5 size-[18px] flex-none" strokeWidth={1.75} aria-hidden />
            <div className="flex flex-1 flex-col gap-[3px]">
              <span className="text-sm font-bold">Tidak dapat diubah, link pembayaran sudah dibuat</span>
              <span className="text-[13px] leading-normal">{detail.lock.text}</span>
            </div>
            <span className="rounded-sm bg-[#6B4100]/[0.08] px-1.5 py-[3px] text-[11px] font-semibold">409</span>
          </div>
        )}

        <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(130px,100%),1fr))] gap-x-6 gap-y-4 pt-1">
          {facts.map((f) => (
            <div key={f.k} className="flex flex-col gap-1">
              <dt className="text-xs font-medium text-muted-foreground">{f.k}</dt>
              <dd className={cn("text-[15px] font-bold", f.primary && "text-primary")}>{f.v}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="flex flex-wrap items-start gap-5">
        <Card role="region" aria-labelledby="h-tbl" className="min-w-0 flex-[2.4_1_640px]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-[18px]">
            <h2 id="h-tbl" className="text-[15px] font-bold">
              Jadwal cicilan
            </h2>
            <span className="text-xs text-muted-foreground">Tandai lunas manual hanya untuk cicilan berikutnya</span>
          </div>
          <DataTable
            className="rounded-none border-0 border-t shadow-none [&_table]:min-w-[720px] [&_table]:text-[13px] [&_td]:px-3.5 [&_th]:px-3.5 [&_th]:text-xs"
            columns={columns}
            rows={detail.installments}
            rowKey={(r) => String(r.no)}
            selectedKey={nextNo ? String(nextNo) : undefined}
          />
        </Card>

        <Card role="region" aria-labelledby="h-log" className="min-w-0 flex-[1_1_280px] px-5 py-[18px]">
          <h2 id="h-log" className="mb-3.5 text-[15px] font-bold">
            Aktivitas
          </h2>
          <ActivityLog items={detail.activity} />
        </Card>
      </div>

      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Batalkan premi?"
        description={`Premi ${detail.id} atas nama ${detail.name} akan dibatalkan. Cicilan yang belum dibayar tidak ditagih lagi dan pengingat dihentikan. Tindakan ini tidak dapat diurungkan.`}
        confirmLabel="Batalkan premi"
        cancelLabel="Kembali"
        reasonLabel="Alasan pembatalan"
        loading={cancelling}
        onConfirm={confirmCancel}
      />
    </AdminLayout>
  );
};

export default DetailPremi;
