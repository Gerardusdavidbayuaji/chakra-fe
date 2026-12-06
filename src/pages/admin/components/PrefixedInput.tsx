import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

type propsPrefixedInput = ComponentProps<"input"> & {
  prefix: string;
};

/** Input dengan awalan statis (mis. "Rp"). id/aria-* diteruskan ke <input> agar cocok dengan FormField. */
const PrefixedInput = (props: propsPrefixedInput) => {
  const { prefix, className, ...rest } = props;

  return (
    <div className="relative flex items-center">
      <span aria-hidden className="absolute left-3 text-sm font-semibold text-muted-foreground">
        {prefix}
      </span>
      <Input className={cn("pl-10", className)} {...rest} />
    </div>
  );
};

export default PrefixedInput;
