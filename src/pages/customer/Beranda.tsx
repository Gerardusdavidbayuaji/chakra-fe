import { useState } from "react";
import dayjs from "dayjs";
import { useSearchParams } from "react-router-dom";

import { formatDate } from "@/utils/formatter";
import CustomerLayout from "@/pages/customer/components/CustomerLayout";
import NextBillCard from "@/pages/customer/components/NextBillCard";
import OtherPremiums from "@/pages/customer/components/OtherPremiums";
import PaymentFlowDialog from "@/pages/customer/components/PaymentFlowDialog";
import ProgressCard from "@/pages/customer/components/ProgressCard";
import TelegramBanner from "@/pages/customer/components/TelegramBanner";
import UpcomingInstallments from "@/pages/customer/components/UpcomingInstallments";
import {
  buildPaymentTarget,
  buildSchedule,
  findPremium,
  formatDateLong,
  summarize,
  weekday,
} from "@/pages/customer/helpers";
import {
  BILL_CONDITIONS,
  PREMIUMS,
  PRIMARY_PREMIUM_ID,
  RECENT_PAYMENTS,
  type BillCondition,
} from "@/pages/customer/mockData";
import type { PaymentTarget } from "@/pages/customer/components/payment/types";

/** "8 Des" dari "2026-12-08". */
const dayMonth = (value: string) => formatDate(value).replace(/\s\d{4}$/, "");

const Beranda = () => {
  const [params] = useSearchParams();
  const [bannerHidden, setBannerHidden] = useState(false);
  const [payTarget, setPayTarget] = useState<PaymentTarget | null>(null);

  // Parameter ?kondisi= dan ?telegram=terhubung hanya untuk mempratinjau varian mockup.
  const kondisi = params.get("kondisi") ?? "normal";
  const condition: BillCondition = kondisi in BILL_CONDITIONS ? (kondisi as BillCondition) : "normal";
  const telegramLinked = params.get("telegram") === "terhubung";

  const premium = findPremium(PRIMARY_PREMIUM_ID)!;
  const schedule = buildSchedule(premium);
  const next = schedule.find((r) => r.state === "next")!;
  const { paid, remaining, total } = summarize(premium);

  const upcoming = schedule
    .filter((r) => r.state === "next" || r.state === "locked")
    .slice(0, 3)
    .map((r) => ({
      no: r.no,
      date: `${r.day}, ${formatDate(r.dueDate)}`,
      sub:
        r.state === "next"
          ? `Cicilan ke-${r.no} · pengingat 1 pada ${dayMonth(dayjs(r.dueDate).subtract(7, "day").format("YYYY-MM-DD"))}`
          : `Cicilan ke-${r.no}`,
      amount: r.amount,
      payable: r.state === "next",
    }));
  const rest = schedule.filter((r) => r.state === "locked").length - (upcoming.length - 1);
  const last = schedule[schedule.length - 1];

  const others = PREMIUMS.filter((p) => p.id !== premium.id && p.paidCount < p.tenor).map((p) => {
    const nextRow = buildSchedule(p).find((r) => r.state === "next")!;
    return {
      id: p.id,
      name: p.name,
      paidCount: p.paidCount,
      tenor: p.tenor,
      nextDueDate: nextRow.dueDate,
      amount: p.installmentAmount,
    };
  });

  const openPayment = () => setPayTarget(buildPaymentTarget(premium, next, schedule));

  return (
    <CustomerLayout active="beranda" title="Beranda" telegramLinked={telegramLinked}>
      <div className="flex flex-wrap items-stretch gap-6">
        <NextBillCard
          premiumId={premium.id}
          premiumName={premium.name}
          polisNo={premium.polisNo}
          installmentNo={next.no}
          tenor={premium.tenor}
          amount={next.amount}
          dueDateLabel={`${weekday(next.dueDate)}, ${formatDateLong(next.dueDate)}`}
          condition={condition}
          onPay={openPayment}
        />
        <ProgressCard
          premiumId={premium.id}
          paidCount={premium.paidCount}
          tenor={premium.tenor}
          startDate={schedule[0].dueDate}
          endDate={last.dueDate}
          remaining={remaining}
          paid={paid}
          total={total}
        />
      </div>

      {!telegramLinked && !bannerHidden && <TelegramBanner onDismiss={() => setBannerHidden(true)} />}

      <div className="flex flex-wrap items-start gap-6">
        <UpcomingInstallments
          premiumId={premium.id}
          items={upcoming}
          moreLabel={
            rest > 0 ? `${rest} cicilan lagi, terakhir ${formatDateLong(last.dueDate)}` : undefined
          }
          onPay={openPayment}
        />
        <OtherPremiums premiums={others} payments={RECENT_PAYMENTS} />
      </div>

      {payTarget && <PaymentFlowDialog target={payTarget} onClose={() => setPayTarget(null)} />}
    </CustomerLayout>
  );
};

export default Beranda;
