import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type propsStepIcon = {
  children: ReactNode;
  className?: string;
};

/** Lingkaran ikon 48px di bagian atas dialog hasil pembayaran. */
const StepIcon = (props: propsStepIcon) => {
  const { children, className } = props;

  return (
    <span className={cn("flex size-12 items-center justify-center rounded-full [&_svg]:size-6", className)}>
      {children}
    </span>
  );
};

export default StepIcon;
