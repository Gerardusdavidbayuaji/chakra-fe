import { ArrowRight, CalendarDays, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { formatRupiah } from "@/utils/formatter";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BILL_CONDITIONS, GRACE_DAYS, type BillCondition } from "@/pages/customer/mockData";

type propsNextBillCard = {
  premiumId: string;
  premiumName: string;
  polisNo: string;
  installmentNo: number;
  tenor: number;
  amount: number;
  dueDateLabel: string;
  condition: BillCondition;
  onPay: () => void;
};

const NextBillCard = (props: propsNextBillCard) => {
  const { premiumId, premiumName, polisNo, installmentNo, tenor, amount, dueDateLabel, condition, onPay } = props;
  const c = BILL_CONDITIONS[condition];

  return (
    <Card
      role="region"
      aria-labelledby="h-next"
      className="flex min-w-0 flex-[1.75_1_560px] flex-col gap-6 p-5 sm:p-7"
    >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 id="h-next" className="text-[13px] font-semibold text-muted-foreground">
              Tagihan berikutnya
            </h2>
            <Pill kind={c.pill} />
          </div>
          <Link
            to={`/premi/${premiumId}`}
            className="text-[13px] font-medium text-subtle-foreground hover:underline"
          >
            {premiumName} · <span className="text-muted-foreground">{polisNo}</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-7">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-subtle-foreground">
              Cicilan ke-{installmentNo} dari {tenor}
            </span>
            <span className="text-[40px] font-extrabold leading-none tracking-[-0.03em] sm:text-[52px]">
              {formatRupiah(amount)}
            </span>
            <span className="mt-1.5 flex items-center gap-2 text-sm text-subtle-foreground">
              <CalendarDays className="size-[18px] shrink-0" strokeWidth={1.5} aria-hidden />
              <span>
                Jatuh tempo <strong className="font-semibold text-foreground">{dueDateLabel}</strong>
              </span>
            </span>
          </div>
          <div className="flex flex-col items-start gap-3.5 sm:items-end">
            <div className={cn("flex items-baseline gap-1.5", c.text)}>
              <span className="text-[34px] font-extrabold leading-none tracking-[-0.02em]">{c.countdownNum}</span>
              <span className="text-sm font-semibold">{c.countdownUnit}</span>
            </div>
            <div className="flex flex-wrap gap-2 sm:justify-end">
              <Button asChild variant="secondary" size="lg" className="px-[18px] font-semibold">
                <Link to={`/premi/${premiumId}`}>Lihat jadwal</Link>
              </Button>
              <Button size="lg" className="gap-2.5 shadow-[0_2px_6px_rgba(31,95,224,0.28)]" onClick={onPay}>
                Bayar sekarang
                <ArrowRight className="!size-[18px]" strokeWidth={2} aria-hidden />
              </Button>
            </div>
          </div>
        </div>

        <DueTrack condition={condition} />

        {c.alert ? (
          <div
            role="status"
            className={cn("flex items-start gap-3 rounded-lg px-3.5 py-3 text-[13px] leading-normal", c.alert.tone)}
          >
            <TriangleAlert className="mt-px size-[18px] shrink-0" strokeWidth={1.75} aria-hidden />
            <span>
              <strong className="font-bold">{c.alert.title}</strong> {c.alert.text}
            </span>
          </div>
        ) : (
          <p className="text-[13px] text-muted-foreground">
            Masa tenggang {GRACE_DAYS} hari setelah jatuh tempo. Cicilan ke-{installmentNo + 1} terbuka setelah
            cicilan ini lunas.
          </p>
        )}
    </Card>
  );
};

type propsDueTrack = { condition: BillCondition };

/** Linimasa hari ini terhadap jatuh tempo dan batas masa tenggang. */
const DueTrack = (props: propsDueTrack) => {
  const { condition } = props;
  const c = BILL_CONDITIONS[condition];

  return (
    <div className="flex flex-col gap-2.5">
      <div
        role="img"
        aria-label={`Hari ini ${c.todayShort}, jatuh tempo 15 Desember, batas masa tenggang 22 Desember`}
        className="relative h-7"
      >
        <div className="absolute inset-x-0 top-2.5 flex h-2 overflow-hidden rounded-full bg-primary-50">
          <div className="w-[57.7%] bg-[#DCE7FD]" />
          <div className="w-[26.9%] bg-[#FCE7BE]" />
          <div className="flex-1 bg-[#FAD4D0]" />
        </div>
        <div className="absolute top-1 h-5 w-0.5 rounded-sm bg-primary" style={{ left: "57.7%" }} />
        <div className="absolute top-1 h-5 w-0.5 rounded-sm bg-[#B26B00]" style={{ left: "84.6%" }} />
        <div
          className={cn(
            "absolute top-0.5 flex size-6 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-background",
            c.border
          )}
          style={{ left: c.todayPos }}
        >
          <span className={cn("size-2 rounded-full", c.dot)} />
        </div>
      </div>
      <div className="relative h-[34px] text-xs text-muted-foreground">
        <TrackLabel left={c.todayPos} title="Hari ini" titleClass="text-foreground" value={c.todayLabel} />
        <TrackLabel left="57.7%" title="Jatuh tempo" titleClass="text-primary" value="15 Des" />
        <TrackLabel left="84.6%" title="Batas tenggang" titleClass="text-warning-foreground" value="22 Des" />
      </div>
    </div>
  );
};

type propsTrackLabel = { left: string; title: string; titleClass: string; value: string };

const TrackLabel = (props: propsTrackLabel) => {
  const { left, title, titleClass, value } = props;

  return (
    <span
      className="absolute flex -translate-x-1/2 flex-col items-center gap-0.5 whitespace-nowrap"
      style={{ left }}
    >
      <strong className={cn("font-semibold", titleClass)}>{title}</strong>
      {value}
    </span>
  );
};

export default NextBillCard;
