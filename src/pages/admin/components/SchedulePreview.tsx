import { CalendarDays, Info } from "lucide-react";

import { cn } from "@/lib/utils";
import { formatDate, formatRupiah } from "@/utils/formatter";
import { Card } from "@/components/ui/card";

export type ScheduleRow = {
  no: number;
  due: Date;
  graceUntil: Date;
  amount: number;
  /** Tanggal jatuh tempo disesuaikan karena bulan lebih pendek. */
  adjusted: boolean;
  rounded: boolean;
};

export type Schedule = {
  rows: ScheduleRow[];
  perMonth: number;
  total: number;
  roundNote?: string;
};

type propsSchedulePreview = {
  /** null bila isian belum valid. */
  schedule: Schedule | null;
};

const th = "sticky top-0 bg-[#F8FAFD] py-2.5 text-xs font-semibold text-muted-foreground border-b";

const SchedulePreview = (props: propsSchedulePreview) => {
  const { schedule } = props;

  return (
    <Card
      role="region"
      aria-labelledby="h-prev"
      aria-live="polite"
      className="flex min-w-0 flex-[1.25_1_480px] flex-col"
    >
      <div className="flex flex-col gap-4 border-b px-6 py-5">
        <div className="flex items-center justify-between gap-3">
          <h2 id="h-prev" className="text-base font-bold">
            Pratinjau jadwal
          </h2>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            Diperbarui langsung
          </span>
        </div>
        {schedule && (
          <>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-[3px]">
                <span className="text-xs text-muted-foreground">Cicilan per bulan</span>
                <span className="text-[22px] font-extrabold tracking-[-0.02em] text-primary">
                  {formatRupiah(schedule.perMonth)}
                </span>
              </div>
              <div className="flex flex-col gap-[3px]">
                <span className="text-xs text-muted-foreground">Jatuh tempo pertama</span>
                <span className="text-[15px] font-bold">{formatDate(schedule.rows[0].due)}</span>
              </div>
              <div className="flex flex-col gap-[3px]">
                <span className="text-xs text-muted-foreground">Selesai</span>
                <span className="text-[15px] font-bold">
                  {formatDate(schedule.rows[schedule.rows.length - 1].due)}
                </span>
              </div>
            </div>
            {schedule.roundNote && (
              <div className="flex gap-2 rounded-md bg-[#F5F8FF] px-3 py-2.5 text-xs leading-[1.45] text-info-foreground">
                <Info className="mt-px size-[15px] flex-none" strokeWidth={1.75} aria-hidden />
                <span>{schedule.roundNote}</span>
              </div>
            )}
          </>
        )}
      </div>

      {schedule ? (
        <>
          <div className="max-h-[640px] overflow-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr>
                  <th scope="col" className={cn(th, "w-16 px-6 text-left")}>No.</th>
                  <th scope="col" className={cn(th, "px-3 text-left")}>Jatuh tempo</th>
                  <th scope="col" className={cn(th, "px-3 text-left")}>Batas tenggang</th>
                  <th scope="col" className={cn(th, "px-6 text-right")}>Nominal</th>
                </tr>
              </thead>
              <tbody>
                {schedule.rows.map((r) => (
                  <tr key={r.no} className="h-11 border-b border-[#EEF2F8] last:border-0">
                    <td className="px-6 font-semibold text-subtle-foreground">{r.no}</td>
                    <td className="px-3">
                      <span className="font-semibold">{formatDate(r.due)}</span>
                      {r.adjusted && (
                        <span className="ml-2 rounded-sm bg-warning px-1.5 py-0.5 text-[11px] font-semibold text-warning-foreground">
                          disesuaikan
                        </span>
                      )}
                    </td>
                    <td className="px-3 text-muted-foreground">{formatDate(r.graceUntil)}</td>
                    <td
                      className={cn(
                        "px-6 text-right font-semibold",
                        r.rounded ? "text-warning-foreground" : "text-foreground"
                      )}
                    >
                      {formatRupiah(r.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-between gap-3 px-6 py-3.5 text-[13px] text-muted-foreground">
            <span>{schedule.rows.length} cicilan</span>
            <span>
              Total <strong className="text-foreground">{formatRupiah(schedule.total)}</strong>
            </span>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-start gap-2.5 px-8 py-12">
          <span className="flex size-11 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <CalendarDays className="size-[22px]" strokeWidth={1.5} aria-hidden />
          </span>
          <span className="text-[15px] font-bold">Jadwal belum bisa dibuat</span>
          <span className="max-w-[420px] text-[13px] leading-normal text-muted-foreground">
            Perbaiki isian yang ditandai merah. Jadwal muncul lagi begitu total, tenor, tanggal jatuh tempo, dan
            tanggal mulai valid.
          </span>
        </div>
      )}
    </Card>
  );
};

export default SchedulePreview;
