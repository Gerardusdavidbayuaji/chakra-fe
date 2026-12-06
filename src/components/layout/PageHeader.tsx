import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type propsPageHeader = {
  title: string;
  description?: ReactNode;
  /** Tombol aksi di kanan (mis. "Buat premi"). */
  actions?: ReactNode;
  className?: string;
};

const PageHeader = (props: propsPageHeader) => {
  const { title, description, actions, className } = props;

  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-3", className)}>
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-xl font-bold tracking-tight">{title}</h2>
        {description && <p className="text-sm text-subtle-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
};

export default PageHeader;