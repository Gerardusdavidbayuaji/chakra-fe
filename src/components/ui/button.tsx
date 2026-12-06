import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover disabled:bg-border disabled:text-muted-foreground",
        secondary:
          "border border-input bg-background font-semibold text-foreground hover:bg-muted disabled:border-border disabled:bg-muted disabled:text-muted-foreground",
        tonal:
          "bg-info text-info-foreground hover:bg-primary-50 disabled:bg-border disabled:text-muted-foreground",
        ghost:
          "font-semibold text-primary hover:bg-primary-50 disabled:text-muted-foreground",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 disabled:bg-border disabled:text-muted-foreground",
        destructiveOutline:
          "border border-[#F5C2BD] bg-background font-semibold text-danger-foreground hover:bg-danger disabled:border-border disabled:bg-muted disabled:text-muted-foreground",
      },
      size: {
        lg: "min-h-[52px] px-[22px] text-[15px] [&_svg]:size-4",
        default: "min-h-11 px-[18px] text-sm [&_svg]:size-4",
        sm: "min-h-9 rounded-md px-3.5 text-[13px] [&_svg]:size-3.5",
        icon: "size-9 rounded-md border border-border bg-background p-0 text-subtle-foreground hover:bg-muted [&_svg]:size-[18px]",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Menampilkan spinner, menonaktifkan tombol, dan memberi aria-busy. */
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, loading, disabled, children, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : "button"}
        className={cn(buttonVariants({ variant, size }), loading && "opacity-90", className)}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading && <Loader2 className="animate-spin" aria-hidden />}
            {children}
          </>
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };