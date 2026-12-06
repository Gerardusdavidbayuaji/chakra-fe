import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type propsSegmentedTabs = {
  items: { value: string; label: string; count?: ReactNode }[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  /** "group" memakai aria-pressed; "tablist" memakai role tab. */
  mode?: "group" | "tablist";
  className?: string;
};

/** Kontrol segmen (latar #E9EEF7) seperti pada mockup daftar premi dan antrean. */
const SegmentedTabs = (props: propsSegmentedTabs) => {
  const { items, value, onChange, ariaLabel, mode = "group", className } = props;
  const isTabs = mode === "tablist";

  return (
    <div
      role={isTabs ? "tablist" : "group"}
      aria-label={ariaLabel}
      className={cn("flex w-fit max-w-full gap-1 overflow-x-auto rounded-lg bg-[#E9EEF7] p-1", className)}
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role={isTabs ? "tab" : undefined}
            aria-selected={isTabs ? active : undefined}
            aria-pressed={isTabs ? undefined : active}
            onClick={() => onChange(item.value)}
            className={cn(
              "inline-flex min-h-9 shrink-0 items-center gap-1 rounded-[9px] px-3 text-[13px] font-semibold transition-colors",
              active
                ? "bg-background text-foreground shadow-[0_1px_2px_rgba(16,32,64,0.08)]"
                : "text-subtle-foreground hover:text-foreground"
            )}
          >
            {item.label}
            {item.count !== undefined && <span className="text-muted-foreground">{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default SegmentedTabs;
