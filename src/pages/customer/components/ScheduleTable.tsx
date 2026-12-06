import { Download, Lock } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { formatDate, formatDateTime, formatRupiah } from "@/utils/formatter";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import type { ScheduleRow } from "@/pages/customer/helpers";

type propsScheduleTable = {
  rows: ScheduleRow[];
  loading?: boolean;
  /** Keterangan di bawah tanggal jatuh tempo cicilan berikutnya, mis. "9 hari lagi". */
  nextNote?: string;
  onPay: (row: ScheduleRow) => void;
};

const head = "h-10 border-y bg-[#F8FAFD] text-xs font-semibold text-muted-foreground";

const ScheduleTable = (props: propsScheduleTable) => {
  const { rows, loading, nextNote, onPay } = props;

  return (
    <Table className="min-w-[820px] border-separate border-spacing-0">
      <TableHeader className="bg-[#F8FAFD]">
        <TableRow className="border-0 hover:bg-transparent">
          <TableHead scope="col" className={cn(head, "w-[72px] px-6")}>
            No.
          </TableHead>
          <TableHead scope="col" className={head}>
            Jatuh tempo
          </TableHead>
          <TableHead scope="col" className={cn(head, "text-right")}>
            Nominal
          </TableHead>
          <TableHead scope="col" className={head}>
            Status
          </TableHead>
          <TableHead scope="col" className={head}>
            Dibayar pada
          </TableHead>
          <TableHead scope="col" className={cn(head, "px-6 text-right")}>
            Aksi
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody aria-busy={loading || undefined}>
        {loading
          ? Array.from({ length: 6 }, (_, i) => (
              <TableRow key={i} className="hover:bg-transparent">
                {Array.from({ length: 6 }, (_, j) => (
                  <TableCell key={j} className={cn("h-[60px] py-0 border-b border-[#EEF2F8]", j === 0 && "px-6")}>
                    <Skeleton className="h-4 w-full max-w-24" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          : rows.map((r) => <ScheduleRowView key={r.no} row={r} nextNote={nextNote} onPay={onPay} />)}
      </TableBody>
    </Table>
  );
};

type propsScheduleRowView = {
  row: ScheduleRow;
  nextNote?: string;
  onPay: (row: ScheduleRow) => void;
};

const ScheduleRowView = (props: propsScheduleRowView) => {
  const { row: r, nextNote, onPay } = props;
  const isNext = r.state === "next" || r.state === "waiting";
  const locked = r.state === "locked";
  const cell = "h-[60px] border-b border-[#EEF2F8] py-0";
  const tipId = `tip-lock-${r.no}`;

  return (
    <TableRow className={cn("border-0", isNext && "bg-[#F5F8FF] hover:bg-[#F5F8FF]")}>
      <TableCell
        className={cn(cell, "px-6 font-semibold", locked && "text-subtle-foreground", isNext && "shadow-[inset_3px_0_0_#1F5FE0]")}
      >
        {r.no}
      </TableCell>
      <TableCell className={cn(cell, locked && "text-subtle-foreground")}>
        <span className="flex flex-col gap-0.5">
          <span className="font-semibold">{formatDate(r.dueDate)}</span>
          <span className="text-xs text-muted-foreground">
            {r.day}
            {r.state === "next" && nextNote ? ` · ${nextNote}` : ""}
          </span>
        </span>
      </TableCell>
      <TableCell className={cn(cell, "text-right font-semibold", locked && "text-subtle-foreground")}>
        {formatRupiah(r.amount)}
      </TableCell>
      <TableCell className={cell}>
        <Pill kind={r.status} />
      </TableCell>
      <TableCell className={cn(cell, "text-[13px] text-subtle-foreground")}>
        {r.paidAt ? formatDateTime(r.paidAt) : "—"}
      </TableCell>
      <TableCell className={cn(cell, "px-6 text-right")}>
        {r.state === "paid" && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 px-2.5"
            onClick={() => toast.success(`Kuitansi cicilan ke-${r.no} diunduh`)}
          >
            <Download className="!size-[15px]" strokeWidth={1.75} aria-hidden />
            Kuitansi
          </Button>
        )}
        {isNext && (
          <Button size="sm" className="min-h-[38px] px-[18px]" onClick={() => onPay(r)}>
            {r.state === "waiting" ? "Lanjutkan pembayaran" : "Bayar"}
          </Button>
        )}
        {locked && (
          <Tooltip>
            <TooltipTrigger asChild>
              <span tabIndex={0} aria-describedby={tipId} className="inline-flex cursor-not-allowed justify-end">
                <Button variant="secondary" size="sm" disabled className="min-h-[38px] gap-1.5 px-3.5">
                  <Lock strokeWidth={1.75} aria-hidden />
                  Bayar
                </Button>
                <span id={tipId} className="sr-only">
                  Bayar cicilan sebelumnya terlebih dahulu
                </span>
              </span>
            </TooltipTrigger>
            <TooltipContent align="end">Bayar cicilan sebelumnya terlebih dahulu</TooltipContent>
          </Tooltip>
        )}
      </TableCell>
    </TableRow>
  );
};

export default ScheduleTable;
