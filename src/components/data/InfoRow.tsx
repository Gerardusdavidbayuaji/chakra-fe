import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type propsInfoRow = {
  label: string;
  value: ReactNode;
  className?: string;
};

const InfoRow = (props: propsInfoRow) => {
  const { label, value, className } = props;

  return (
    <div className={cn("flex items-baseline justify-between gap-4 py-2 text-sm", className)}>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold">{value}</dd>
    </div>
  );
};

export default InfoRow;