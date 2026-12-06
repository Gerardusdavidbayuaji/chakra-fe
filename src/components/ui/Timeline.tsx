import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type TimelineTone = "primary" | "success" | "danger" | "neutral";

type propsTimeline = {
  items: {
    title: ReactNode;
    description?: ReactNode;
    time?: string;
    tone?: TimelineTone;
  }[];
  className?: string;
};

const DOT: Record<TimelineTone, string> = {
  primary: "bg-primary",
  success: "bg-success-foreground",
  danger: "bg-destructive",
  neutral: "bg-muted-foreground",
};

const Timeline = (props: propsTimeline) => {
  const { items, className } = props;

  return (
    <ol className={cn("flex flex-col", className)}>
      {items.map((item, i) => (
        <li key={i} className="relative flex gap-3 pb-5 last:pb-0">
          {i < items.length - 1 && (
            <span aria-hidden className="absolute left-[5px] top-4 h-full w-px bg-border" />
          )}
          <span
            aria-hidden
            className={cn(
              "relative mt-1.5 size-[11px] shrink-0 rounded-full ring-4 ring-background",
              DOT[item.tone ?? "primary"]
            )}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-semibold">{item.title}</span>
              {item.time && (
                <time className="shrink-0 text-xs text-muted-foreground">{item.time}</time>
              )}
            </div>
            {item.description && (
              <span className="text-[13px] text-subtle-foreground">{item.description}</span>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};

export default Timeline;