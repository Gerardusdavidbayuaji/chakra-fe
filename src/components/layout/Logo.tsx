import { ShieldCheck } from "lucide-react";

import { cn } from "@/lib/utils";

type propsLogo = {
  /** Teks kecil di bawah "Chakra". Kosongkan untuk logo saja. */
  subtitle?: string;
  /** Sembunyikan teks (sidebar diciutkan). */
  iconOnly?: boolean;
  className?: string;
};

const Logo = (props: propsLogo) => {
  const { subtitle, iconOnly, className } = props;

  return (
    <span className={cn("flex items-center gap-2.5 text-foreground", className)}>
      <span className="flex size-[34px] shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <ShieldCheck className="size-5" aria-hidden />
      </span>
      {!iconOnly && (
        <span className="flex flex-col gap-0.5">
          <span className="text-[17px] font-extrabold leading-none tracking-tight">Chakra</span>
          {subtitle && (
            <span className="text-[11px] font-medium leading-none text-muted-foreground">{subtitle}</span>
          )}
        </span>
      )}
    </span>
  );
};

export default Logo;