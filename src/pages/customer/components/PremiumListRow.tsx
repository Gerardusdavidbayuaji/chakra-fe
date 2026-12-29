import { Car, ChevronRight, Heart, Shield, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { formatRupiah } from "@/utils/formatter";
import Pill from "@/components/ui/Pill";
import type { PillKind } from "@/utils/constants/pillKinds";

export type PremiumIcon = "shield" | "heart" | "car";

export const PREMIUM_ROW_GRID =
  "grid grid-cols-[minmax(0,2.2fr)_minmax(0,1.5fr)_minmax(0,1.4fr)_minmax(0,1fr)_40px] gap-6";

const ICONS: Record<PremiumIcon, LucideIcon> = { shield: Shield, heart: Heart, car: Car };

export type PremiumListItem = {
  id: string;
  name: string;
  polisNo: string;
  icon: PremiumIcon;
  completed: boolean;
  statusPill: PillKind;
  paidCount: number;
  tenor: number;
  percent: number;
  due: string;
  dueSub: string;
  remaining: number;
  total: number;
};

type propsPremiumListRow = {
  item: PremiumListItem;
};

const PremiumListRow = (props: propsPremiumListRow) => {
  const { item } = props;
  const Icon = ICONS[item.icon];

  return (
    <Link
      to={`/premiums/${item.id}`}
      className={cn(PREMIUM_ROW_GRID, "items-center border-b border-[#EEF2F8] px-6 py-5 last:border-b-0 hover:bg-muted/60")}
    >
      <span className="flex min-w-0 items-center gap-3.5">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-lg",
            item.completed ? "bg-neutral text-neutral-foreground" : "bg-info text-info-foreground"
          )}
        >
          <Icon className="size-[22px]" strokeWidth={1.5} aria-hidden />
        </span>
        <span className="flex min-w-0 flex-col gap-1">
          <span className="text-[15px] font-semibold">{item.name}</span>
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            {item.polisNo}
            <Pill kind={item.statusPill} size="sm" />
          </span>
        </span>
      </span>

      <span className="flex flex-col gap-2">
        <span className="flex justify-between text-xs text-muted-foreground">
          <span>
            <strong className="font-bold text-foreground">{item.paidCount}</strong> dari {item.tenor} lunas
          </span>
          <span>{item.percent}%</span>
        </span>
        <span className="flex h-1.5 overflow-hidden rounded-full bg-[#EEF2F8]">
          <span
            className={cn("rounded-full", item.completed ? "bg-success-foreground" : "bg-primary")}
            style={{ width: `${item.percent}%` }}
          />
        </span>
      </span>

      <span className="flex flex-col gap-[3px]">
        <span className={cn("text-sm font-semibold", item.completed && "text-subtle-foreground")}>{item.due}</span>
        <span className="text-xs text-muted-foreground">{item.dueSub}</span>
      </span>

      <span className="flex flex-col gap-[3px] text-right">
        <span className="text-[15px] font-bold">{formatRupiah(item.remaining)}</span>
        <span className="text-xs text-muted-foreground">dari {formatRupiah(item.total)}</span>
      </span>

      <span className="flex justify-end text-muted-foreground">
        <ChevronRight className="size-[18px]" strokeWidth={1.75} aria-hidden />
      </span>
    </Link>
  );
};

export default PremiumListRow;
