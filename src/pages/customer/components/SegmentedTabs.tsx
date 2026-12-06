import { cn } from "@/lib/utils";

type propsSegmentedTabs = {
  label: string;
  items: { value: string; label: string; count: number }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

/** Filter berbentuk kontrol segmen (tablist) seperti pada mockup Premi saya. */
const SegmentedTabs = (props: propsSegmentedTabs) => {
  const { label, items, value, onChange, className } = props;

  return (
    <div role="tablist" aria-label={label} className={cn("flex gap-1 rounded-lg bg-[#E9EEF7] p-1", className)}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            className={cn(
              "min-h-9 rounded-[9px] px-3.5 text-[13px] font-semibold transition-colors",
              active
                ? "bg-background text-foreground shadow-[0_1px_2px_rgba(16,32,64,0.08)]"
                : "text-subtle-foreground hover:bg-background/50"
            )}
          >
            {item.label} <span className="text-muted-foreground">{item.count}</span>
          </button>
        );
      })}
    </div>
  );
};

export default SegmentedTabs;
