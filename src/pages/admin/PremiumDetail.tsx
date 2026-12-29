import { Ban, Lock, Pause, Pencil, Play, SearchX } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { formatDate, formatDateTime, formatRupiah } from "@/utils/formatter";
import type { PillKind } from "@/utils/constants/pillKinds";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import Avatar from "@/components/ui/Avatar";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import ActivityLog, { type ActivityItem } from "@/pages/admin/components/ActivityLog";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import { customerOf, NOT_YET_CONNECTED } from "@/pages/admin/helpers";
import { usePremium, usePremiumInstallments } from "@/utils/hooks/premiums/use-premium-queries";
import { useUserDirectory } from "@/utils/hooks/users/use-user-queries";
import { INSTALLMENT_STATUS_PILL, type IInstallment } from "@/utils/apis/installments";
import { premiumCode, premiumTitle, type IPremium } from "@/utils/apis/premiums";
import type { ApiError } from "@/utils/config";

const crumb = { label: "Daftar premi", to: "/admin/premiums" };

type DetailRow = {
  id: string;
  no: number;
  due: string;
  amount: number;
  status: PillKind;
  isPaid: boolean;
  hasLink: boolean;
  paidAt: string;
  via: string;
  ref: string;
};

const toDetailRow = (i: IInstallment): DetailRow => {
  const isPaid = i.status === "Paid";
  return {
    id: i.id,
    no: i.installmentNumber,
    due: formatDate(i.dueDate),
    amount: i.amount,
    status: INSTALLMENT_STATUS_PILL[i.status],
    isPaid,
    hasLink: !isPaid && !!i.paymentOrderId,
    paidAt: i.paidAt ? formatDateTime(i.paidAt) : "—",
    // Lunas tanpa order Midtrans = ditandai lunas manual oleh admin
    via: isPaid ? (i.paymentOrderId ? "Midtrans" : "Manual") : i.paymentOrderId ? "Link Midtrans dibuat" : "",
    ref: i.paymentOrderId ?? "—",
  };
};

// TODO(api): belum ada endpoint log aktivitas; sementara disusun dari data premi & cicilan
const buildActivity = (premium: IPremium, installments: IInstallment[]): ActivityItem[] => {
  const items: (ActivityItem & { at: string })[] = installments
    .filter((i) => i.paidAt)
    .map((i) => ({
      at: i.paidAt!,
      title: `Cicilan ke-${i.installmentNumber} lunas`,
      meta: `${formatDateTime(i.paidAt!)} · ${i.paymentOrderId ? "Midtrans" : "Manual"}`,
      tone: "success",
    }));
  if (premium.status === "Cancelled") {
    items.push({ at: premium.updatedAt, title: "Premi dibatalkan", meta: formatDateTime(premium.updatedAt), tone: "danger" });
  }
  items.push({ at: premium.createdAt, title: "Premi dibuat", meta: formatDateTime(premium.createdAt), tone: "neutral" });
  return items.sort((a, b) => b.at.localeCompare(a.at)).map(({ title, meta, tone }) => ({ title, meta, tone }));
};

const notYet = () => toast.info(NOT_YET_CONNECTED.title, { description: NOT_YET_CONNECTED.description });

const AdminPremiumDetailPage = () => {
  const { id } = useParams();
  const premiumQuery = usePremium(id);
  const installmentsQuery = usePremiumInstallments(id);
  const usersQuery = useUserDirectory();

  const queryError = (premiumQuery.error ?? installmentsQuery.error) as ApiError | null;

  if (queryError && (queryError.status === 404 || queryError.status === 400)) {
    return (
      <AdminLayout active="premiums" title="Premi tidak ditemukan" crumb={crumb}>
        <Card>
          <EmptyState
            icon={SearchX}
            title="Premi tidak ditemukan"
            description="Premi dengan alamat ini tidak ada."
            action={
              <Button asChild variant="secondary">
                <Link to="/admin/premiums">Kembali ke daftar premi</Link>
              </Button>
            }
          />
        </Card>
      </AdminLayout>
    );
  }

  if (queryError) {
    return (
      <AdminLayout active="premiums" title="Detail premi" crumb={crumb}>
        <Card>
          <ErrorState
            title="Gagal memuat premi"
            description={queryError.message}
            onRetry={() => {
              void premiumQuery.refetch();
              void installmentsQuery.refetch();
            }}
          />
        </Card>
      </AdminLayout>
    );
  }

  const premium = premiumQuery.data;
  if (!premium) {
    return (
      <AdminLayout active="premiums" title="Detail premi" crumb={crumb}>
        <Card className="flex flex-col gap-4 p-6" aria-busy="true">
          <Skeleton className="h-10 w-72" />
          <Skeleton className="h-16 w-full" />
        </Card>
      </AdminLayout>
    );
  }

  const installments = installmentsQuery.data ?? [];
  const rows = installments.map(toDetailRow);
  const customer = customerOf(premium, usersQuery.data);
  const cancelled = premium.status === "Cancelled";
  const done = premium.status === "Completed";
  const reminderOn = !premium.remindersPaused;
  const nextNo = premium.status === "Active" ? rows.find((r) => !r.isPaid && r.status !== "cancelled")?.no : undefined;
  // BE menolak edit (409) begitu ada link pembayaran yang pernah dibuat
  const locked = !cancelled && installments.some((i) => i.paymentOrderId);
  const linkRow = rows.find((r) => r.hasLink);

  const facts = [
    { k: "Total premi", v: formatRupiah(premium.totalAmount) },
    { k: "Tenor", v: `${premium.tenorMonths} bulan` },
    { k: "Jatuh tempo", v: `Tgl ${premium.dueDayOfMonth}` },
    { k: "Masa tenggang", v: `${premium.gracePeriodDays} hari` },
    { k: "Mulai", v: formatDate(premium.startDate) },
    { k: "Lunas", v: `${premium.paidInstallmentCount} dari ${premium.tenorMonths}` },
    { k: "Sisa", v: formatRupiah(cancelled ? 0 : premium.remainingAmount), primary: true },
  ];

  const columns: DataTableColumn<DetailRow>[] = [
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
          <Pill kind={r.status} />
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
        if (r.isPaid) return <span className="text-xs text-muted-foreground">{r.ref}</span>;
        if (r.no === nextNo) {
          return (
            <Button
              variant="secondary"
              size="sm"
              className="rounded-md border-primary font-bold text-primary hover:bg-primary-50"
              onClick={notYet}
            >
              Tandai lunas
            </Button>
          );
        }
        const reason = cancelled ? "Premi sudah dibatalkan" : nextNo ? `Tandai cicilan ke-${nextNo} terlebih dahulu` : "Tidak ada tagihan";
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
      active="premiums"
      title={`${premiumCode(premium)} · ${customer.name}`}
      crumb={crumb}
      className="gap-5"
    >
      <Card role="region" aria-label="Ringkasan premi" className="flex flex-col gap-5 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Avatar name={customer.name} size="lg" />
            <div className="flex flex-col gap-1">
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-lg font-bold">{premiumTitle(premium)}</span>
                {cancelled ? (
                  <Pill kind="cancelled" />
                ) : done ? (
                  <Pill kind="completed" />
                ) : (
                  <>
                    <Pill kind="active" />
                    <Pill kind={reminderOn ? "rem_on" : "rem_off"} label={reminderOn ? "Pengingat aktif" : "Pengingat dijeda"} />
                  </>
                )}
              </span>
              <span className="text-[13px] text-muted-foreground">
                {customer.name} · {customer.email}
                {customer.telegramLinked !== null &&
                  ` · Telegram ${customer.telegramLinked ? "terhubung" : "belum terhubung"}`}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              className="rounded-lg px-3.5"
              aria-describedby={locked ? "lock-msg" : undefined}
              disabled={cancelled || locked}
              onClick={notYet}
            >
              <Pencil strokeWidth={1.5} aria-hidden />
              Edit
            </Button>
            <Button variant="secondary" className="rounded-lg px-3.5" disabled={cancelled || done} onClick={notYet}>
              {reminderOn ? <Pause strokeWidth={1.75} aria-hidden /> : <Play strokeWidth={1.75} aria-hidden />}
              {reminderOn ? "Jeda pengingat" : "Lanjutkan pengingat"}
            </Button>
            <Button
              variant="destructiveOutline"
              className="rounded-lg px-3.5"
              disabled={cancelled || done}
              onClick={notYet}
            >
              <Ban strokeWidth={1.5} aria-hidden />
              Batalkan premi
            </Button>
          </div>
        </div>

        {locked && (
          <div id="lock-msg" role="status" className="flex items-start gap-3 rounded-lg bg-warning px-4 py-3.5 text-[#6B4100]">
            <Lock className="mt-0.5 size-[18px] flex-none" strokeWidth={1.75} aria-hidden />
            <div className="flex flex-1 flex-col gap-[3px]">
              <span className="text-sm font-bold">Tidak dapat diubah, link pembayaran sudah dibuat</span>
              <span className="text-[13px] leading-normal">
                {linkRow
                  ? `Ada link Midtrans untuk cicilan ke-${linkRow.no} (order ${linkRow.ref}).`
                  : "Link pembayaran sudah pernah dibuat untuk premi ini."}{" "}
                Nominal dan jadwal premi tidak bisa diedit lagi.
              </span>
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
            rows={rows}
            rowKey={(r) => r.id}
            loading={installmentsQuery.isPending}
            selectedKey={rows.find((r) => r.no === nextNo)?.id}
          />
        </Card>

        <Card role="region" aria-labelledby="h-log" className="min-w-0 flex-[1_1_280px] px-5 py-[18px]">
          <h2 id="h-log" className="mb-3.5 text-[15px] font-bold">
            Aktivitas
          </h2>
          <ActivityLog items={buildActivity(premium, installments)} />
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminPremiumDetailPage;
