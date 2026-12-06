import type { ReactNode } from "react";
import { RotateCw, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type propsErrorState = {
  title: string;
  description?: ReactNode;
  onRetry?: () => void;
  /** Aksi tambahan di samping "Coba lagi" (mis. tombol "Ke beranda"). */
  secondaryAction?: ReactNode;
  /** Mis. "503 · ID permintaan 7f3a-91c2". */
  code?: string;
  className?: string;
};

const ErrorState = (props: propsErrorState) => {
  const { title, description, onRetry, secondaryAction, code, className } = props;

  return (
    <div role="alert" className={cn("flex flex-col items-center gap-3 px-6 py-10 text-center", className)}>
      <span className="flex size-12 items-center justify-center rounded-xl bg-danger text-danger-foreground">
        <TriangleAlert className="size-6" aria-hidden />
      </span>
      <div className="flex max-w-sm flex-col gap-1">
        <h3 className="text-[15px] font-semibold">{title}</h3>
        {description && <p className="text-[13px] leading-relaxed text-subtle-foreground">{description}</p>}
      </div>
      {(onRetry || secondaryAction) && (
        <div className="flex flex-wrap justify-center gap-3">
          {onRetry && (
            <Button onClick={onRetry}>
              <RotateCw aria-hidden />
              Coba lagi
            </Button>
          )}
          {secondaryAction}
        </div>
      )}
      {code && <p className="text-xs text-muted-foreground">Kode: {code}</p>}
    </div>
  );
};

export default ErrorState;