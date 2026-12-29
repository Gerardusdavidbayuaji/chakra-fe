import { ArrowRight, CalendarDays, TriangleAlert } from "lucide-react";
import dayjs from "dayjs";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { formatRupiah } from "@/utils/formatter";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { billConditionOf, daysUntil, formatDateLong, graceEndOf } from "@/pages/customer/helpers";
import { BILL_CONDITION_STYLE } from "@/utils/apis/installments";

type propsNextBillCard = {
  premiumId: string;
  premiumName: string;
  polisNo: string;
  installmentNo: number;
  tenor: number;
  amount: number;
  /** "YYYY-MM-DD" */
  dueDate: string;
  dueDateLabel: string;
  graceDays: number;
  onPay: () => void;
};

/** "6 Des" */
const dayMonth = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short" });

const NextBillCard = (props: propsNextBillCard) => {
  const { premiumId, premiumName, polisNo, installmentNo, tenor, amount, dueDate, dueDateLabel, graceDays, onPay } =
    props;
  const condition = billConditionOf(dueDate, graceDays);
  const style = BILL_CONDITION_STYLE[condition];
  const days = daysUntil(dueDate);
  const graceEnd = graceEndOf(dueDate, graceDays);
  const graceLeft = daysUntil(graceEnd);

  const countdown =
    condition === "normal"
      ? { num: days, unit: days === 0 ? "jatuh tempo hari ini" : "hari lagi" }
      : condition === "masa-tenggang"
        ? { num: graceLeft, unit: "hari tersisa di masa tenggang" }
        : { num: -graceLeft, unit: "hari terlambat" };

  const alert =
    condition === "masa-tenggang"
      ? {
          title: `Lewat jatuh tempo ${-days} hari.`,
          text: `Bayar sebelum ${formatDateLong(graceEnd)} agar cicilan tidak tercatat terlambat.`,
        }
      : condition === "terlambat"
        ? {
            title: `Masa tenggang berakhir ${formatDateLong(graceEnd)}.`,
            text: `Cicilan ke-${installmentNo + 1} dan seterusnya tetap terkunci sampai cicilan ini lunas.`,
          }
        : null;

  return (
    <Card role="region" aria-labelledby="h-next" className="flex min-w-0 flex-[1.75_1_560px] flex-col gap-6 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 id="h-next" className="text-[13px] font-semibold text-muted-foreground">
            Tagihan berikutnya
          </h2>
          <Pill kind={style.pill} />
        </div>
        <Link to={`/premiums/${premiumId}`} className="text-[13px] font-medium text-subtle-foreground hover:underline">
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
          <div className={cn("flex items-baseline gap-1.5", style.text)}>
            <span className="text-[34px] font-extrabold leading-none tracking-[-0.02em]">{countdown.num}</span>
            <span className="text-sm font-semibold">{countdown.unit}</span>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            <Button asChild variant="secondary" size="lg" className="px-[18px] font-semibold">
              <Link to={`/premiums/${premiumId}`}>Lihat jadwal</Link>
            </Button>
            <Button size="lg" className="gap-2.5 shadow-[0_2px_6px_rgba(31,95,224,0.28)]" onClick={onPay}>
              Bayar sekarang
              <ArrowRight className="!size-[18px]" strokeWidth={2} aria-hidden />
            </Button>
          </div>
        </div>
      </div>

      <DueTrack dueDate={dueDate} graceEnd={graceEnd} border={style.border} dot={style.dot} />

      {alert ? (
        <div
          role="status"
          className={cn("flex items-start gap-3 rounded-lg px-3.5 py-3 text-[13px] leading-normal", style.alertTone)}
        >
          <TriangleAlert className="mt-px size-[18px] shrink-0" strokeWidth={1.75} aria-hidden />
          <span>
            <strong className="font-bold">{alert.title}</strong> {alert.text}
          </span>
        </div>
      ) : (
        <p className="text-[13px] text-muted-foreground">
          Masa tenggang {graceDays} hari setelah jatuh tempo.
          {installmentNo < tenor && ` Cicilan ke-${installmentNo + 1} terbuka setelah cicilan ini lunas.`}
        </p>
      )}
    </Card>
  );
};

type propsDueTrack = { dueDate: string; graceEnd: string; border: string; dot: string };

/** Linimasa hari ini terhadap jatuh tempo dan batas masa tenggang. */
const DueTrack = (props: propsDueTrack) => {
  const { dueDate, graceEnd, border, dot } = props;

  // Rentang: 15 hari sebelum jatuh tempo s.d. 4 hari setelah batas tenggang (proporsi sama dengan mockup)
  const start = dayjs(dueDate).subtract(15, "day");
  const end = dayjs(graceEnd).add(4, "day");
  const span = end.diff(start, "day");
  const position = (date: dayjs.Dayjs) => {
    const percent = (date.diff(start, "day") / span) * 100;
    return `${Math.min(Math.max(percent, 0), 100).toFixed(1)}%`;
  };

  const today = dayjs().startOf("day");
  const todayPos = position(today);
  const duePos = position(dayjs(dueDate));
  const gracePos = position(dayjs(graceEnd));
  const todayLabel = dayMonth(today.format("YYYY-MM-DD"));

  return (
    <div className="flex flex-col gap-2.5">
      <div
        role="img"
        aria-label={`Hari ini ${todayLabel}, jatuh tempo ${formatDateLong(dueDate)}, batas masa tenggang ${formatDateLong(graceEnd)}`}
        className="relative h-7"
      >
        <div className="absolute inset-x-0 top-2.5 flex h-2 overflow-hidden rounded-full bg-primary-50">
          <div className="bg-[#DCE7FD]" style={{ width: duePos }} />
          <div className="bg-[#FCE7BE]" style={{ width: `calc(${gracePos} - ${duePos})` }} />
          <div className="flex-1 bg-[#FAD4D0]" />
        </div>
        <div className="absolute top-1 h-5 w-0.5 rounded-sm bg-primary" style={{ left: duePos }} />
        <div className="absolute top-1 h-5 w-0.5 rounded-sm bg-[#B26B00]" style={{ left: gracePos }} />
        <div
          className={cn(
            "absolute top-0.5 flex size-6 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-background",
            border
          )}
          style={{ left: todayPos }}
        >
          <span className={cn("size-2 rounded-full", dot)} />
        </div>
      </div>
      <div className="relative h-[34px] text-xs text-muted-foreground">
        <TrackLabel left={todayPos} title="Hari ini" titleClass="text-foreground" value={todayLabel} />
        <TrackLabel left={duePos} title="Jatuh tempo" titleClass="text-primary" value={dayMonth(dueDate)} />
        <TrackLabel left={gracePos} title="Batas tenggang" titleClass="text-warning-foreground" value={dayMonth(graceEnd)} />
      </div>
    </div>
  );
};

type propsTrackLabel = { left: string; title: string; titleClass: string; value: string };

const TrackLabel = (props: propsTrackLabel) => {
  const { left, title, titleClass, value } = props;

  return (
    <span className="absolute flex -translate-x-1/2 flex-col items-center gap-0.5 whitespace-nowrap" style={{ left }}>
      <strong className={cn("font-semibold", titleClass)}>{title}</strong>
      {value}
    </span>
  );
};

export default NextBillCard;
