import { cn } from "@/lib/utils";

type propsProgress = {
  value: number;
  max: number;
  /** linear: satu batang. segment: satu segmen per cicilan. */
  variant?: "linear" | "segment";
  label?: string;
  className?: string;
};

const Progress = (props: propsProgress) => {
  const { value, max, variant = "linear", label, className } = props;
  const done = value >= max;
  const fill = done ? "bg-success-foreground" : "bg-primary";

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-label={label ?? `${value} dari ${max}`}
      className={cn("w-full", className)}
    >
      {variant === "linear" ? (
        <div className="h-2 overflow-hidden rounded-full bg-border">
          <div
            className={cn("h-full rounded-full transition-[width]", fill)}
            style={{ width: `${Math.min(100, (value / max) * 100)}%` }}
          />
        </div>
      ) : (
        <div className="flex gap-1">
          {Array.from({ length: max }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-2 flex-1 rounded-full",
                i < value
                  ? fill
                  : i === value
                    ? "border border-dashed border-primary bg-primary-50"
                    : "bg-border"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Progress;