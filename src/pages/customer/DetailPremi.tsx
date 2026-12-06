import { useState } from "react";
import { Lock } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { formatDate, formatRupiah } from "@/utils/formatter";
import EmptyState from "@/components/feedback/EmptyState";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import CustomerLayout from "@/pages/customer/components/CustomerLayout";
import PaymentFlowDialog from "@/pages/customer/components/PaymentFlowDialog";
import PremiumSummary from "@/pages/customer/components/PremiumSummary";
import ScheduleTable from "@/pages/customer/components/ScheduleTable";
import type { PaymentOutcome, PaymentTarget } from "@/pages/customer/components/payment/types";
import useMockLoading from "@/pages/customer/hooks/useMockLoading";
import {
  buildPaymentTarget,
  buildSchedule,
  daysUntil,
  findPremium,
  summarize,
  type ScheduleRow,
} from "@/pages/customer/helpers";
import { GRACE_DAYS } from "@/pages/customer/mockData";

const dueNote = (days: number) => (days >= 0 ? `${days} hari lagi` : `${-days} hari terlambat`);

const DetailPremi = () => {
  const { id } = useParams();
  const premium = findPremium(id);
  const loading = useMockLoading();
  const [paidCount, setPaidCount] = useState(premium?.paidCount ?? 0);
  const [waitingNo, setWaitingNo] = useState<number>();
  const [flow, setFlow] = useState<{ target: PaymentTarget; resume: boolean }>();

  if (!premium) {
    return (
      <CustomerLayout active="premi" title="Premi tidak ditemukan" crumb={{ label: "Premi saya", to: "/premi" }}>
        <Card>
          <EmptyState
            title="Premi tidak ditemukan"
            description="Premi ini tidak ada atau bukan milik akun Anda."
            action={
              <Button asChild variant="secondary">
                <Link to="/premi">Kembali ke Premi saya</Link>
              </Button>
            }
          />
        </Card>
      </CustomerLayout>
    );
  }

  const schedule = buildSchedule(premium, paidCount, waitingNo);
  const { total, paid, remaining, percent, completed } = summarize(premium, paidCount);
  const next = schedule.find((r) => r.state === "next" || r.state === "waiting");
  const nextDays = next ? daysUntil(next.dueDate) : 0;
  const last = schedule[schedule.length - 1];
  const paidRows = schedule.filter((r) => r.state === "paid").length;

  const startPay = (row: ScheduleRow) =>
    setFlow({ target: buildPaymentTarget(premium, row, schedule), resume: row.state === "waiting" });

  const handleClose = (outcome: PaymentOutcome) => {
    const no = flow?.target.installmentNo;
    setFlow(undefined);
    if (!no) return;
    if (outcome === "paid") {
      setPaidCount(no);
      setWaitingNo(undefined);
    } else if (outcome === "waiting") {
      setWaitingNo(no);
    }
  };

  const facts = [
    { label: "Total premi", value: formatRupiah(total) },
    { label: "Tenor", value: `${premium.tenor} bulan` },
    { label: "Jatuh tempo", value: `Setiap tanggal ${new Date(`${premium.startDate}T00:00:00`).getDate()}` },
    { label: "Masa tenggang", value: `${GRACE_DAYS} hari` },
    { label: "Mulai", value: formatDate(premium.startDate) },
    { label: "Selesai", value: formatDate(last.dueDate) },
  ];

  return (
    <CustomerLayout active="premi" title={premium.name} crumb={{ label: "Premi saya", to: "/premi" }}>
      <PremiumSummary
        polisNo={premium.polisNo}
        completed={completed}
        facts={facts}
        paid={paid}
        remaining={remaining}
        percent={percent}
        next={
          next && {
            no: next.no,
            amount: next.amount,
            dueDate: next.dueDate,
            dueIn: dueNote(nextDays),
            waiting: next.state === "waiting",
          }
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
              Cicilan dibayar berurutan. Cicilan berikutnya terbuka setelah yang sebelumnya lunas.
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
          <ScheduleTable rows={schedule} loading={loading} nextNote={dueNote(nextDays)} onPay={startPay} />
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

export default DetailPremi;
