import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

type propsStepper = {
  steps: { label: string; description?: string }[];
  /** Indeks langkah aktif (mulai dari 0). Langkah sebelumnya dianggap selesai. */
  current: number;
  className?: string;
};

const Stepper = (props: propsStepper) => {
  const { steps, current, className } = props;

  return (
    <ol className={cn("flex items-start", className)} aria-label="Langkah">
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li
            key={step.label}
            aria-current={active ? "step" : undefined}
            className="relative flex flex-1 flex-col items-center gap-2 text-center"
          >
            {i > 0 && (
              <span
                aria-hidden
                className={cn(
                  "absolute right-1/2 top-4 h-0.5 w-full -translate-y-1/2",
                  i <= current ? "bg-primary" : "bg-border"
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 flex size-8 items-center justify-center rounded-full border-2 text-[13px] font-bold",
                done && "border-primary bg-primary text-primary-foreground",
                active && "border-primary bg-background text-primary",
                !done && !active && "border-border bg-background text-muted-foreground"
              )}
            >
              {done ? <Check className="size-4" aria-hidden /> : i + 1}
            </span>
            <span className="flex flex-col gap-0.5">
              <span
                className={cn(
                  "text-xs font-semibold",
                  active || done ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
              {step.description && (
                <span className="text-[11px] text-muted-foreground">{step.description}</span>
              )}
            </span>
          </li>
        );
      })}
    </ol>
  );
};

export default Stepper;