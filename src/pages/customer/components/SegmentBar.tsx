import { cn } from "@/lib/utils";

type propsSegmentBar = {
  value: number;
  max: number;
  label: string;
  className?: string;
};

/** Satu segmen per cicilan; segmen berikutnya diberi cincin biru. */
const SegmentBar = (props: propsSegmentBar) => {
  const { value, max, label, className } = props;

  return (
    <div
      role="img"
      aria-label={label}
      className={cn("grid gap-1", className)}
      style={{ gridTemplateColumns: `repeat(${max}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={cn(
            "h-2.5 rounded-[3px]",
            i < value ? "bg-primary" : i === value ? "bg-background shadow-[inset_0_0_0_2px_#1F5FE0]" : "bg-border"
          )}
        />
      ))}
    </div>
  );
};

export default SegmentBar;
