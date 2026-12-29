import { formatDate, formatRupiah } from "@/utils/formatter";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PREMIUM_STATUS_PILL, type PremiumStatus } from "@/utils/apis/premiums";

type propsPremiumSummary = {
  polisNo: string;
  status: PremiumStatus;
  facts: { label: string; value: string }[];
  paid: number;
  remaining: number;
  percent: number;
  next?: {
    no: number;
    amount: number;
    dueDate: string;
    /** Mis. "9 hari lagi". */
    dueIn: string;
    waiting: boolean;
  };
  onPay: () => void;
};

const PremiumSummary = (props: propsPremiumSummary) => {
  const { polisNo, status, facts, paid, remaining, percent, next, onPay } = props;
  const completed = status === "Completed";

  return (
    <Card role="region" aria-label="Ringkasan premi" className="flex flex-wrap gap-7 p-6">
      <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Pill kind={PREMIUM_STATUS_PILL[status]} />
          <span className="text-[13px] text-muted-foreground">
            No. polis <strong className="font-semibold text-foreground">{polisNo}</strong>
          </span>
        </div>
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-x-6 gap-y-[18px]">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-1">
              <dt className="text-xs font-medium text-muted-foreground">{f.label}</dt>
              <dd className="text-[15px] font-bold">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              <strong className="text-foreground">{formatRupiah(paid)}</strong> dibayar
            </span>
            <span>
              Sisa <strong className="text-foreground">{formatRupiah(remaining)}</strong>
            </span>
          </div>
          <div
            role="img"
            aria-label={`${percent} persen lunas`}
            className="flex h-2 overflow-hidden rounded-full bg-[#EEF2F8]"
          >
            <span
              className={completed ? "rounded-full bg-success-foreground" : "rounded-full bg-primary"}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-[1_1_280px] flex-col justify-between gap-2.5 rounded-[14px] border border-[#DCE7FD] bg-[#F5F8FF] p-5">
        {next ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-subtle-foreground">
                Cicilan berikutnya · ke-{next.no}
              </span>
              <Pill kind={next.waiting ? "waiting" : "pending"} size="sm" />
            </div>
            <span className="text-[32px] font-extrabold tracking-[-0.02em]">{formatRupiah(next.amount)}</span>
            <span className="text-[13px] text-subtle-foreground">
              Jatuh tempo {formatDate(next.dueDate)} · <strong className="text-primary">{next.dueIn}</strong>
            </span>
            <Button size="lg" className="mt-1.5 min-h-12 w-full" onClick={onPay}>
              {next.waiting ? "Lanjutkan pembayaran" : `Bayar cicilan ke-${next.no}`}
            </Button>
          </>
        ) : status === "Cancelled" ? (
          <>
            <Pill kind="cancelled" size="sm" className="self-start" />
            <span className="text-[22px] font-extrabold tracking-[-0.02em]">Premi dibatalkan</span>
            <span className="text-[13px] text-subtle-foreground">
              Tidak ada tagihan yang bisa dibayar. Hubungi agen Anda bila ada pertanyaan.
            </span>
          </>
        ) : (
          <>
            <Pill kind="completed" size="sm" className="self-start" />
            <span className="text-[22px] font-extrabold tracking-[-0.02em]">Semua cicilan lunas</span>
            <span className="text-[13px] text-subtle-foreground">
              Tidak ada tagihan tersisa untuk premi ini. Kuitansi tiap cicilan bisa diunduh dari jadwal.
            </span>
          </>
        )}
      </div>
    </Card>
  );
};

export default PremiumSummary;
