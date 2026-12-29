import { useState } from "react";
import { Lock } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";

import { formatDate, formatRupiah } from "@/utils/formatter";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import CustomerLayout from "@/pages/customer/components/CustomerLayout";
import PaymentFlowDialog from "@/pages/customer/components/PaymentFlowDialog";
import PremiumSummary from "@/pages/customer/components/PremiumSummary";
import ScheduleTable from "@/pages/customer/components/ScheduleTable";
import type { PaymentOutcome, PaymentTarget } from "@/pages/customer/components/payment/types";
import {
  buildPaymentTarget,
  buildSchedule,
  daysUntil,
  summarize,
  type ScheduleRow,
} from "@/pages/customer/helpers";
import { usePremium, usePremiumInstallments } from "@/utils/hooks/premiums/use-premium-queries";
import { INSTALLMENTS_QUERY_KEY } from "@/utils/apis/installments";
import { PREMIUMS_QUERY_KEY, premiumCode, premiumTitle } from "@/utils/apis/premiums";
import type { ApiError } from "@/utils/config";

const dueNote = (days: number) => (days >= 0 ? `${days} hari lagi` : `${-days} hari terlambat`);

const crumb = { label: "Premi saya", to: "/premiums" };

const CustomerPremiumDetailPage = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const premiumQuery = usePremium(id);
  const installmentsQuery = usePremiumInstallments(id);
  const [waitingNo, setWaitingNo] = useState<number>();
  const [flow, setFlow] = useState<{ target: PaymentTarget; resume: boolean }>();

  const queryError = (premiumQuery.error ?? installmentsQuery.error) as ApiError | null;

  // 404 dari BE juga dipakai untuk premi milik nasabah lain
  if (queryError && (queryError.status === 404 || queryError.status === 400)) {
    return (
      <CustomerLayout active="premiums" title="Premi tidak ditemukan" crumb={crumb}>
        <Card>
          <EmptyState
            title="Premi tidak ditemukan"
            description="Premi ini tidak ada atau bukan milik akun Anda."
            action={
              <Button asChild variant="secondary">
                <Link to="/premiums">Kembali ke Premi saya</Link>
              </Button>
            }
          />
        </Card>
      </CustomerLayout>
    );
  }

  if (queryError) {
    return (
      <CustomerLayout active="premiums" title="Detail premi" crumb={crumb}>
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
      </CustomerLayout>
    );
  }

  const premium = premiumQuery.data;
  if (!premium) {
    return (
      <CustomerLayout active="premiums" title="Detail premi" crumb={crumb}>
        <Card className="flex flex-col gap-4 p-6" aria-busy="true">
          <Skeleton className="h-6 w-56" />
          <Skeleton className="h-4 w-full max-w-md" />
          <Skeleton className="h-24 w-full" />
        </Card>
      </CustomerLayout>
    );
  }

  const schedule = buildSchedule(installmentsQuery.data ?? [], waitingNo);
  const { total, paid, remaining, percent } = summarize(premium);
  const next = schedule.find((r) => r.state === "next" || r.state === "waiting");
  const nextDays = next ? daysUntil(next.dueDate) : 0;
  const last = schedule[schedule.length - 1];
  const paidRows = schedule.filter((r) => r.state === "paid").length;
  const canPay = premium.status === "Active";

  const startPay = (row: ScheduleRow) =>
    setFlow({ target: buildPaymentTarget(premium, row, schedule), resume: row.state === "waiting" });

  const handleClose = (outcome: PaymentOutcome) => {
    const no = flow?.target.installmentNo;
    setFlow(undefined);
    if (!no) return;
    if (outcome === "paid") {
      setWaitingNo(undefined);
      void queryClient.invalidateQueries({ queryKey: PREMIUMS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: INSTALLMENTS_QUERY_KEY });
    } else if (outcome === "waiting") {
      setWaitingNo(no);
    }
  };

  const facts = [
    { label: "Total premi", value: formatRupiah(total) },
    { label: "Tenor", value: `${premium.tenorMonths} bulan` },
    { label: "Jatuh tempo", value: `Setiap tanggal ${premium.dueDayOfMonth}` },
    { label: "Masa tenggang", value: `${premium.gracePeriodDays} hari` },
    { label: "Mulai", value: formatDate(premium.startDate) },
    { label: "Selesai", value: last ? formatDate(last.dueDate) : "—" },
  ];

  return (
    <CustomerLayout active="premiums" title={premiumTitle(premium)} crumb={crumb}>
      <PremiumSummary
        polisNo={premiumCode(premium)}
        status={premium.status}
        facts={facts}
        paid={paid}
        remaining={remaining}
        percent={percent}
        next={
          canPay && next
            ? {
                no: next.no,
                amount: next.amount,
                dueDate: next.dueDate,
                dueIn: dueNote(nextDays),
                waiting: next.state === "waiting",
              }
            : undefined
        }
        onPay={() => next && startPay(next)}
      />

      <Card role="region" aria-labelledby="h-sched">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
          <div className="flex flex-col gap-1">
            <h2 id="h-sched" className="text-base font-bold">
              Jadwal cicilan
            </h2>
            <span className="text-[13px] text-muted-foreground">
              {premium.status === "Cancelled"
                ? "Premi ini sudah dibatalkan. Cicilan yang belum lunas tidak bisa dibayar."
                : "Cicilan dibayar berurutan. Cicilan berikutnya terbuka setelah yang sebelumnya lunas."}
            </span>
          </div>
          <span className="flex gap-4 text-xs text-subtle-foreground">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-[3px] bg-primary" />
              Bisa dibayar
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="size-[13px]" strokeWidth={2} aria-hidden />
              Terkunci
            </span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <ScheduleTable
            rows={canPay ? schedule : schedule.map((r) => (r.state === "paid" ? r : { ...r, state: "locked" }))}
            loading={installmentsQuery.isPending}
            nextNote={dueNote(nextDays)}
            onPay={startPay}
          />
        </div>

        <div className="flex flex-wrap justify-between gap-2 px-6 py-4 text-[13px] text-muted-foreground">
          <span>
            {schedule.length} cicilan · {paidRows} lunas · {schedule.length - paidRows} tersisa
          </span>
          <span>
            Total <strong className="text-foreground">{formatRupiah(total)}</strong>
          </span>
        </div>
      </Card>

      {flow && (
        <PaymentFlowDialog
          target={flow.target}
          initialStep={flow.resume ? "waiting" : "confirm"}
          onClose={handleClose}
        />
      )}
    </CustomerLayout>
  );
};

export default CustomerPremiumDetailPage;
