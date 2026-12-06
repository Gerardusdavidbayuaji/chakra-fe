import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

type propsStatCard = {
  label: string;
  value: string;
  hint?: string;
  icon?: LucideIcon;
  /** Warna angka. */
  tone?: "default" | "primary" | "danger";
  className?: string;
};

const VALUE_TONE = {
  default: "text-foreground",
  primary: "text-primary",
  danger: "text-danger-foreground",
};

const StatCard = (props: propsStatCard) => {
  const { label, value, hint, icon: Icon, tone = "default", className } = props;

  return (
    <Card className={cn("flex flex-col gap-1 p-5", className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        {Icon && <Icon className="size-4 text-muted-foreground" aria-hidden />}
      </div>
      <p className={cn("text-[26px] font-extrabold leading-tight tracking-tight", VALUE_TONE[tone])}>
        {value}
      </p>
      {hint && <p className="text-xs text-subtle-foreground">{hint}</p>}
    </Card>
  );
};

export default StatCard;