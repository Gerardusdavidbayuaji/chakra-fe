import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

type propsCalendar = {
  value?: Date;
  onSelect: (date: Date) => void;
  /** Tanggal sebelum ini tidak bisa dipilih. */
  minDate?: Date;
  className?: string;
};

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

const Calendar = (props: propsCalendar) => {
  const { value, onSelect, minDate, className } = props;
  const [cursor, setCursor] = useState(() => {
    const base = value ?? new Date();
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const today = new Date();
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Senin = 0
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const monthLabel = cursor.toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  const cells: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const shift = (step: number) => setCursor(new Date(year, month + step, 1));

  return (
    <div className={cn("flex w-[272px] flex-col gap-2.5", className)}>
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Bulan sebelumnya"
          onClick={() => shift(-1)}
          className="flex size-9 items-center justify-center rounded-md text-subtle-foreground hover:bg-muted"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <span className="text-sm font-bold capitalize" aria-live="polite">
          {monthLabel}
        </span>
        <button
          type="button"
          aria-label="Bulan berikutnya"
          onClick={() => shift(1)}
          className="flex size-9 items-center justify-center rounded-md text-subtle-foreground hover:bg-muted"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>

      <div role="grid" aria-label={monthLabel} className="grid grid-cols-7 gap-0.5 text-center">
        {DAYS.map((d) => (
          <span
            key={d}
            className="flex h-7 items-center justify-center text-[11px] font-semibold text-muted-foreground"
          >
            {d}
          </span>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <span key={`e${i}`} />;
          const date = new Date(year, month, day);
          const selected = value ? isSameDay(date, value) : false;
          const isToday = isSameDay(date, today);
          const disabled = minDate ? date < startOfDay(minDate) : false;
          return (
            <button
              key={day}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-current={isToday ? "date" : undefined}
              onClick={() => onSelect(date)}
              className={cn(
                "flex h-9 items-center justify-center rounded-md text-[13px] font-medium",
                selected
                  ? "bg-primary font-bold text-primary-foreground"
                  : "hover:bg-muted disabled:text-[#98A2B3] disabled:hover:bg-transparent",
                isToday && !selected && "font-bold shadow-[inset_0_0_0_1px_hsl(var(--primary))]"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;