import type { ReactNode } from "react";
import { Inbox, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type propsEmptyState = {
  title: string;
  description?: ReactNode;
  icon?: LucideIcon;
  /** Tombol atau tautan langkah berikutnya. */
  action?: ReactNode;
  className?: string;
};

const EmptyState = (props: propsEmptyState) => {
  const { title, description, icon: Icon = Inbox, action, className } = props;

  return (
    <div className={cn("flex flex-col items-center gap-3 px-6 py-10 text-center", className)}>
      <span className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
        <Icon className="size-6" aria-hidden />
      </span>
      <div className="flex max-w-sm flex-col gap-1">
        <h3 className="text-[15px] font-semibold">{title}</h3>
        {description && <p className="text-[13px] leading-relaxed text-subtle-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
};

export default EmptyState;