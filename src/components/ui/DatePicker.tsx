import { useState } from "react";
import { CalendarDays } from "lucide-react";

import { cn } from "@/lib/utils";
import { formatDate } from "@/utils/formatter";
import { fieldClass } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Calendar from "@/components/ui/Calendar";

type propsDatePicker = {
  value?: Date;
  onChange: (date: Date) => void;
  placeholder?: string;
  minDate?: Date;
  disabled?: boolean;
  invalid?: boolean;
  id?: string;
  className?: string;
};

const DatePicker = (props: propsDatePicker) => {
  const { value, onChange, placeholder = "Pilih tanggal", minDate, disabled, invalid, id, className } = props;
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          disabled={disabled}
          aria-haspopup="dialog"
          aria-invalid={invalid || undefined}
          className={cn(fieldClass, "flex h-11 items-center justify-between gap-2 text-left", className)}
        >
          <span className={cn(!value && "text-muted-foreground")}>
            {value ? formatDate(value) : placeholder}
          </span>
          <CalendarDays className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        </button>
      </PopoverTrigger>
      <PopoverContent>
        <Calendar
          value={value}
          minDate={minDate}
          onSelect={(date) => {
            onChange(date);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
};

export default DatePicker;