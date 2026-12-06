import {
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
  type ReactNode,
} from "react";
import { CircleAlert } from "lucide-react";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

type propsFormField = {
  label: string;
  /** Satu elemen kontrol (Input, Textarea, SelectTrigger, DatePicker, ...). */
  children: ReactNode;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

const FormField = (props: propsFormField) => {
  const { label, children, hint, error, required, className } = props;
  const id = useId();
  const messageId = `${id}-message`;

  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error || hint ? messageId : undefined,
      })
    : children;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id}>
        {label}
        {required && (
          <span className="ml-0.5 text-destructive" aria-hidden>
            *
          </span>
        )}
      </Label>
      {control}
      {error ? (
        <span
          id={messageId}
          role="alert"
          className="flex items-center gap-1.5 text-xs text-danger-foreground"
        >
          <CircleAlert className="size-[13px] shrink-0" aria-hidden />
          {error}
        </span>
      ) : (
        hint && (
          <span id={messageId} className="text-xs text-muted-foreground">
            {hint}
          </span>
        )
      )}
    </div>
  );
};

export default FormField;