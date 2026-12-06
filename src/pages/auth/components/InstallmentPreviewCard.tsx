import { cn } from "@/lib/utils";
import { PREVIEW_PROGRESS, PREVIEW_ROWS, PREVIEW_TITLE, type PreviewRowKind } from "@/pages/auth/mockData";

const KIND_CLASS: Record<PreviewRowKind, { row: string; pill: string }> = {
  paid: { row: "bg-white", pill: "bg-success text-success-foreground" },
  pay: { row: "bg-[#F5F8FF]", pill: "bg-primary text-primary-foreground" },
  locked: { row: "bg-white", pill: "bg-neutral text-neutral-foreground" },
};

/** Kartu ilustrasi jadwal cicilan di panel merek (dekoratif). */
const InstallmentPreviewCard = () => {
  return (
    <div
      aria-hidden
      className="flex max-w-[460px] flex-col gap-1 rounded-xl bg-white p-[18px] text-foreground shadow-[0_18px_40px_rgba(8,24,80,0.28)]"
    >
      <div className="flex items-center justify-between px-1 pb-2.5">
        <span className="text-[13px] font-bold">{PREVIEW_TITLE}</span>
        <span className="text-xs text-muted-foreground">{PREVIEW_PROGRESS}</span>
      </div>
      {PREVIEW_ROWS.map((row) => (
        <div key={row.no} className={cn("flex items-center gap-3 rounded-md p-2.5", KIND_CLASS[row.kind].row)}>
          <span className="w-7 text-xs font-bold text-subtle-foreground">{row.no}</span>
          <span className="flex-1 text-[13px] font-semibold">{row.date}</span>
          <span className="text-[13px] font-semibold text-subtle-foreground">{row.amount}</span>
          <span
            className={cn(
              "flex h-6 min-w-[84px] items-center justify-center rounded-full px-2 text-[11px] font-bold",
              KIND_CLASS[row.kind].pill
            )}
          >
            {row.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default InstallmentPreviewCard;
