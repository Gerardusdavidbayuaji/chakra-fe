import { ArrowRight, Lock } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { formatRupiah } from "@/utils/formatter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export type UpcomingItem = {
  no: number;
  /** Mis. "Selasa, 15 Des 2026". */
  date: string;
  sub: string;
  amount: number;
  payable: boolean;
};

type propsUpcomingInstallments = {
  premiumId: string;
  items: UpcomingItem[];
  /** Mis. "5 cicilan lagi, terakhir 15 Juli 2027"; kosong bila tidak ada sisa. */
  moreLabel?: string;
  onPay: () => void;
};

const UpcomingInstallments = (props: propsUpcomingInstallments) => {
  const { premiumId, items, moreLabel, onPay } = props;

  return (
    <Card role="region" aria-labelledby="h-up" className="min-w-0 flex-[1.4_1_480px] p-6">
      <div className="mb-2 flex items-center justify-between">
        <h2 id="h-up" className="text-[15px] font-semibold">
          Cicilan mendatang
        </h2>
        <span className="text-xs text-muted-foreground">Harus dibayar berurutan</span>
      </div>

      <ol className="flex flex-col">
        {items.map((u) => (
          <li key={u.no} className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-stretch gap-x-3.5">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "mt-[18px] size-3.5 shrink-0 rounded-full border-2",
                  u.payable ? "border-primary bg-primary" : "border-[#C6D2E5] bg-background"
                )}
              />
              <span className="mt-1 w-0.5 flex-1 bg-border" />
            </div>
            <div className="flex flex-col gap-[3px] border-b border-[#EEF2F8] py-3.5">
              <span className={cn("text-sm font-semibold", !u.payable && "text-subtle-foreground")}>{u.date}</span>
              <span className="text-xs text-muted-foreground">{u.sub}</span>
            </div>
            <div className="flex items-center gap-3.5 border-b border-[#EEF2F8] py-3.5">
              <span className={cn("text-sm font-bold", !u.payable && "text-subtle-foreground")}>
                {formatRupiah(u.amount)}
              </span>
              {u.payable ? (
                <Button size="sm" onClick={onPay}>
                  Bayar
                </Button>
              ) : (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span
                      tabIndex={0}
                      className="flex min-h-9 items-center gap-1.5 rounded-md bg-muted px-2.5 text-xs font-semibold text-muted-foreground"
                    >
                      <Lock className="size-3.5" strokeWidth={1.75} aria-hidden />
                      Terkunci
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>Bayar cicilan sebelumnya terlebih dahulu</TooltipContent>
                </Tooltip>
              )}
            </div>
          </li>
        ))}
      </ol>

      {moreLabel && (
        <Link
          to={`/premiums/${premiumId}`}
          className="ml-[42px] mt-3.5 inline-flex min-h-8 items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-primary-hover"
        >
          {moreLabel}
          <ArrowRight className="size-3.5" strokeWidth={2} aria-hidden />
        </Link>
      )}
    </Card>
  );
};

export default UpcomingInstallments;
