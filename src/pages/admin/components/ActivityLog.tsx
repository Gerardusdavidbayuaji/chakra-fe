import { cn } from "@/lib/utils";

export type ActivityItem = {
  title: string;
  meta: string;
  tone: "primary" | "success" | "warning" | "neutral" | "danger";
};

type propsActivityLog = {
  items: ActivityItem[];
  className?: string;
};

const DOT: Record<ActivityItem["tone"], string> = {
  primary: "bg-primary",
  success: "bg-success-foreground",
  warning: "bg-[#B26B00]",
  danger: "bg-destructive",
  neutral: "bg-[#98A2B3]",
};

/** Timeline aktivitas premi (titik 10px, judul + keterangan). Timeline bersama belum punya nada "warning". */
const ActivityLog = (props: propsActivityLog) => {
  const { items, className } = props;

  return (
    <ol className={cn("flex flex-col", className)}>
      {items.map((item, i) => (
        <li key={`${item.title}-${i}`} className="grid grid-cols-[20px_minmax(0,1fr)] gap-3">
          <span className="flex flex-col items-center">
            <span aria-hidden className={cn("mt-[5px] size-2.5 shrink-0 rounded-full", DOT[item.tone])} />
            {i < items.length - 1 && <span aria-hidden className="my-1 w-0.5 flex-1 bg-[#EEF2F8]" />}
          </span>
          <span className="flex flex-col gap-0.5 pb-4">
            <span className="text-[13px] font-semibold">{item.title}</span>
            <span className="text-xs text-muted-foreground">{item.meta}</span>
          </span>
        </li>
      ))}
    </ol>
  );
};

export default ActivityLog;
