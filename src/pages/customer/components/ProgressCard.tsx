import { Link } from "react-router-dom";

import { formatDate, formatRupiah } from "@/utils/formatter";
import { Card } from "@/components/ui/card";
import SegmentBar from "@/pages/customer/components/SegmentBar";

type propsProgressCard = {
  premiumId: string;
  paidCount: number;
  tenor: number;
  startDate: string;
  endDate: string;
  remaining: number;
  paid: number;
  total: number;
};

const monthYear = (value: string) =>
  formatDate(value).replace(/^\d+\s/, "");

const ProgressCard = (props: propsProgressCard) => {
  const { premiumId, paidCount, tenor, startDate, endDate, remaining, paid, total } = props;

  return (
    <Card role="region" aria-labelledby="h-prog" className="flex min-w-0 flex-[1_1_320px] flex-col gap-5 p-6">
      <div className="flex items-center justify-between">
        <h2 id="h-prog" className="text-[15px] font-semibold">
          Progres premi
        </h2>
        <Link to={`/premiums/${premiumId}`} className="text-[13px] font-semibold text-primary hover:text-primary-hover">
          Detail
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-extrabold leading-none tracking-[-0.02em]">{paidCount}</span>
          <span className="text-sm font-semibold text-subtle-foreground">dari {tenor} cicilan lunas</span>
        </div>
        <SegmentBar
          value={paidCount}
          max={tenor}
          label={`${paidCount} dari ${tenor} cicilan lunas, cicilan ke-${paidCount + 1} berikutnya`}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{monthYear(startDate)}</span>
          <span>{monthYear(endDate)}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3.5 border-t border-[#EEF2F8] pt-[18px]">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground">Sisa premi</span>
          <span className="text-[26px] font-extrabold tracking-[-0.02em] text-primary">{formatRupiah(remaining)}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-[3px]">
            <span className="text-xs font-medium text-muted-foreground">Sudah dibayar</span>
            <span className="text-[15px] font-bold">{formatRupiah(paid)}</span>
          </div>
          <div className="flex flex-col gap-[3px]">
            <span className="text-xs font-medium text-muted-foreground">Total premi</span>
            <span className="text-[15px] font-bold">{formatRupiah(total)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProgressCard;
