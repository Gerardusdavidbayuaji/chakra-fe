import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { PILL_KINDS, TONE_CLASS, type PillKind } from "@/utils/constants/pillKinds";

const pillVariants = cva(
  "inline-flex items-center gap-[5px] whitespace-nowrap rounded-full font-semibold leading-none",
  {
    variants: {
      size: {
        sm: "h-5 pl-[7px] pr-[9px] text-[11px]",
        md: "h-6 pl-[7px] pr-[9px] text-xs",
      },
    },
    defaultVariants: { size: "md" },
  }
);

type propsPill = VariantProps<typeof pillVariants> & {
  kind: PillKind;
  /** Menimpa label bawaan dari `kind`. */
  label?: string;
  className?: string;
};

const Pill = (props: propsPill) => {
  const { kind, size, label, className } = props;
  const { label: defaultLabel, tone, icon: Icon } = PILL_KINDS[kind];

  return (
    <span className={cn(pillVariants({ size }), TONE_CLASS[tone], className)}>
      <Icon className="size-3 shrink-0" strokeWidth={2.25} aria-hidden />
      <span>{label ?? defaultLabel}</span>
    </span>
  );
};

export default Pill;