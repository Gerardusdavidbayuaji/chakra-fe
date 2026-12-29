import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import { Link } from "react-router-dom";

import { formatDate, formatRupiah } from "@/utils/formatter";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import CustomerLayout from "@/pages/customer/components/CustomerLayout";
import NextBillCard from "@/pages/customer/components/NextBillCard";
import OtherPremiums, { type OtherPremium, type RecentPayment } from "@/pages/customer/components/OtherPremiums";
import PaymentFlowDialog from "@/pages/customer/components/PaymentFlowDialog";
import ProgressCard from "@/pages/customer/components/ProgressCard";
import TelegramBanner from "@/pages/customer/components/TelegramBanner";
import UpcomingInstallments from "@/pages/customer/components/UpcomingInstallments";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";
import { buildPaymentTarget, buildSchedule, formatDateLong, summarize, weekday } from "@/pages/customer/helpers";
import { useAuth } from "@/utils/states";
import { usePremiumInstallments, usePremiums } from "@/utils/hooks/premiums/use-premium-queries";
import { FIRST_REMINDER_DAYS_BEFORE, INSTALLMENTS_QUERY_KEY } from "@/utils/apis/installments";
import { PREMIUMS_QUERY_KEY, premiumCode, premiumTitle, type IPremium } from "@/utils/apis/premiums";

/** "8 Des" dari "2026-12-08". */
const dayMonth = (value: string) => formatDate(value).replace(/\s\d{4}$/, "");

/** Premi aktif dengan jatuh tempo terdekat menjadi tagihan utama Beranda. */
const pickPrimary = (premiums: IPremium[]) =>
  premiums
    .filter((p) => p.status === "Active" && p.nextDueDate)
    .sort((a, b) => a.nextDueDate!.localeCompare(b.nextDueDate!))[0];

const CustomerHomeSkeleton = () => (
  <div aria-busy="true" className="flex flex-col gap-6">
    <div className="flex flex-wrap gap-6">
      <Skeleton className="h-[340px] min-w-0 flex-[1.75_1_560px] rounded-xl" />
      <Skeleton className="h-[340px] min-w-0 flex-[1_1_300px] rounded-xl" />
    </div>
    <Skeleton className="h-48 w-full rounded-xl" />
  </div>
);

const CustomerHomePage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [bannerHidden, setBannerHidden] = useState(false);
  const [payTarget, setPayTarget] = useState<PaymentTarget | null>(null);

  const premiumsQuery = usePremiums({ size: 100 });
  const premiums = premiumsQuery.data?.data ?? [];
  const premium = pickPrimary(premiums);
  const installmentsQuery = usePremiumInstallments(premium?.id);

  const telegramLinked = user?.telegramChatId != null;
  const banner = !telegramLinked && !bannerHidden && <TelegramBanner onDismiss={() => setBannerHidden(true)} />;

  if (premiumsQuery.isError || installmentsQuery.isError) {
    const error = premiumsQuery.error ?? installmentsQuery.error;
    return (
      <CustomerLayout active="home" title="Beranda">
        <Card>
          <ErrorState
            title="Gagal memuat tagihan"
            description={error?.message}
            onRetry={() => {
              void premiumsQuery.refetch();
              void installmentsQuery.refetch();
            }}
          />
        </Card>
      </CustomerLayout>
    );
  }

  if (premiumsQuery.isPending || (premium && installmentsQuery.isPending)) {
    return (
      <CustomerLayout active="home" title="Beranda">
        <CustomerHomeSkeleton />
      </CustomerLayout>
    );
  }

  if (!premium) {
    return (
      <CustomerLayout active="home" title="Beranda">
        <Card>
          <EmptyState
            title="Tidak ada tagihan aktif"
            description="Semua premi Anda sudah lunas, atau belum ada premi yang didaftarkan admin."
            action={
              <Button asChild variant="secondary">
                <Link to="/premiums">Lihat premi saya</Link>
              </Button>
            }
          />
        </Card>
        {banner}
      </CustomerLayout>
    );
  }

  const installments = installmentsQuery.data ?? [];
  const schedule = buildSchedule(installments);
  const next = schedule.find((r) => r.state === "next");
  const { paid, remaining, total } = summarize(premium);
  const first = schedule[0];
  const last = schedule[schedule.length - 1];

  const upcoming = schedule
    .filter((r) => r.state === "next" || r.state === "locked")
    .slice(0, 3)
    .map((r) => ({
      no: r.no,
      date: `${r.day}, ${formatDate(r.dueDate)}`,
      sub:
        r.state === "next"
          ? `Cicilan ke-${r.no} · pengingat 1 pada ${dayMonth(dayjs(r.dueDate).subtract(FIRST_REMINDER_DAYS_BEFORE, "day").format("YYYY-MM-DD"))}`
          : `Cicilan ke-${r.no}`,
      amount: r.amount,
      payable: r.state === "next",
    }));
  const rest = schedule.filter((r) => r.state === "locked").length - Math.max(upcoming.length - 1, 0);

  const others: OtherPremium[] = premiums
    .filter((p) => p.id !== premium.id && p.status === "Active" && p.nextDueDate)
    .map((p) => ({
      id: p.id,
      name: premiumTitle(p),
      paidCount: p.paidInstallmentCount,
      tenor: p.tenorMonths,
      nextDueDate: p.nextDueDate!,
      amount: p.baseInstallmentAmount,
    }));

  // TODO(api): belum ada endpoint riwayat pembayaran nasabah; sementara dari cicilan lunas premi utama
  const recentPayments: RecentPayment[] = installments
    .filter((i) => i.status === "Paid" && i.paidAt)
    .sort((a, b) => b.paidAt!.localeCompare(a.paidAt!))
    .slice(0, 2)
    .map((i) => ({
      title: `${premiumTitle(premium)} · cicilan ke-${i.installmentNumber}`,
      meta: formatDate(i.paidAt!),
      amount: formatRupiah(i.amount),
    }));

  const openPayment = () => next && setPayTarget(buildPaymentTarget(premium, next, schedule));

  return (
    <CustomerLayout active="home" title="Beranda" telegramLinked={telegramLinked}>
      <div className="flex flex-wrap items-stretch gap-6">
        {next && (
          <NextBillCard
            premiumId={premium.id}
            premiumName={premiumTitle(premium)}
            polisNo={premiumCode(premium)}
            installmentNo={next.no}
            tenor={premium.tenorMonths}
            amount={next.amount}
            dueDate={next.dueDate}
            dueDateLabel={`${weekday(next.dueDate)}, ${formatDateLong(next.dueDate)}`}
            graceDays={premium.gracePeriodDays}
            onPay={openPayment}
          />
        )}
        {first && last && (
          <ProgressCard
            premiumId={premium.id}
            paidCount={premium.paidInstallmentCount}
            tenor={premium.tenorMonths}
            startDate={first.dueDate}
            endDate={last.dueDate}
            remaining={remaining}
            paid={paid}
            total={total}
          />
        )}
      </div>

      {banner}

      <div className="flex flex-wrap items-start gap-6">
        <UpcomingInstallments
          premiumId={premium.id}
          items={upcoming}
          moreLabel={rest > 0 && last ? `${rest} cicilan lagi, terakhir ${formatDateLong(last.dueDate)}` : undefined}
          onPay={openPayment}
        />
        <OtherPremiums premiums={others} payments={recentPayments} />
      </div>

      {payTarget && (
        <PaymentFlowDialog
          target={payTarget}
          onClose={(outcome) => {
            setPayTarget(null);
            if (outcome !== "paid") return;
            void queryClient.invalidateQueries({ queryKey: PREMIUMS_QUERY_KEY });
            void queryClient.invalidateQueries({ queryKey: INSTALLMENTS_QUERY_KEY });
          }}
        />
      )}
    </CustomerLayout>
  );
};

export default CustomerHomePage;
