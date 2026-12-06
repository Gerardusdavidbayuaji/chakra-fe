import { cn } from "@/lib/utils";

type propsFilterTabs = {
  items: { value: string; label: string; count?: number }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

const FilterTabs = (props: propsFilterTabs) => {
  const { items, value, onChange, className } = props;

  return (
    <div role="group" aria-label="Filter status" className={cn("flex flex-wrap gap-2", className)}>
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.value)}
            className={cn(
              "flex min-h-9 items-center gap-2 rounded-full border px-3.5 text-[13px] font-semibold transition-colors",
              active
                ? "border-transparent bg-primary-50 text-primary"
                : "border-border bg-background text-subtle-foreground hover:bg-muted"
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  "rounded-full px-1.5 text-[11px] tabular-nums",
                  active ? "bg-primary text-primary-foreground" : "bg-border text-muted-foreground"
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default FilterTabs;