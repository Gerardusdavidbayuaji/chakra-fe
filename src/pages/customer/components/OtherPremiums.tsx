import { Link } from "react-router-dom";

import { formatDate, formatRupiah } from "@/utils/formatter";
import { Check } from "lucide-react";

export type RecentPayment = { title: string; meta: string; amount: string };

export type OtherPremium = {
  id: string;
  name: string;
  paidCount: number;
  tenor: number;
  nextDueDate: string;
  amount: number;
};

type propsOtherPremiums = {
  premiums: OtherPremium[];
  payments: RecentPayment[];
};

/** Kolom kanan Beranda: premi lain dan pembayaran terakhir. */
const OtherPremiums = (props: propsOtherPremiums) => {
  const { premiums, payments } = props;

  return (
    <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-7 px-1 pt-1">
      {premiums.length > 0 && (
        <section aria-labelledby="h-other" className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 id="h-other" className="text-[15px] font-semibold">
              Premi lain
            </h2>
            <Link to="/premiums" className="text-[13px] font-semibold text-primary hover:text-primary-hover">
              Semua premi
            </Link>
          </div>
          {premiums.map((p) => (
            <Link
              key={p.id}
              to={`/premiums/${p.id}`}
              className="flex flex-col gap-2.5 rounded-[14px] border bg-background px-4 py-3.5 hover:bg-muted/60"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{p.name}</span>
                <span className="text-xs font-semibold text-subtle-foreground">
                  {p.paidCount}/{p.tenor}
                </span>
              </span>
              <span className="flex h-1.5 overflow-hidden rounded-full bg-[#EEF2F8]">
                <span
                  className="rounded-full bg-primary"
                  style={{ width: `${(p.paidCount / p.tenor) * 100}%` }}
                />
              </span>
              <span className="flex justify-between text-xs text-muted-foreground">
                <span>Berikutnya {formatDate(p.nextDueDate)}</span>
                <span className="font-semibold text-foreground">{formatRupiah(p.amount)}</span>
              </span>
            </Link>
          ))}
        </section>
      )}

      {payments.length > 0 && (
      <section aria-labelledby="h-hist" className="flex flex-col gap-1">
        <h2 id="h-hist" className="mb-1.5 text-[15px] font-semibold">
          Pembayaran terakhir
        </h2>
        {payments.map((h) => (
          <div key={h.title + h.meta} className="flex items-center gap-3 border-b py-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-success text-success-foreground">
              <Check className="size-[18px]" strokeWidth={1.75} aria-hidden />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[13px] font-semibold">{h.title}</span>
              <span className="text-xs text-muted-foreground">{h.meta}</span>
            </span>
            <span className="text-[13px] font-bold">{h.amount}</span>
          </div>
        ))}
      </section>
      )}
    </div>
  );
};

export default OtherPremiums;
