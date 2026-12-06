import * as React from "react";

import { cn } from "@/lib/utils";

export const fieldClass =
  "w-full rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus-visible:border-primary focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_#DCE7FD] aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:shadow-[0_0_0_3px_#FDECEB] disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type = "text", ...props }, ref) => (
    <input ref={ref} type={type} className={cn(fieldClass, "h-11", className)} {...props} />
  )
);
Input.displayName = "Input";

export { Input };