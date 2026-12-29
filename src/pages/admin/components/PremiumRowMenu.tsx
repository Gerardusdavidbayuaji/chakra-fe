import { Ban, CircleCheck, Ellipsis, Eye, Pause, Pencil, Play } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { PremiumRow } from "@/pages/admin/helpers";

export type PremiumMenuAction = "detail" | "edit" | "toggle-reminder" | "mark-paid" | "cancel";

type propsPremiumRowMenu = {
  row: PremiumRow;
  onAction: (action: PremiumMenuAction, row: PremiumRow) => void;
};

const itemClass = "min-h-10 gap-2.5 rounded-[8px] px-2.5 text-[13px] font-medium";

const PremiumRowMenu = (props: propsPremiumRowMenu) => {
  const { row, onAction } = props;
  const closed = row.status === "cancelled" || row.status === "completed";
  const paused = row.reminder === "rem_off";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Aksi untuk ${row.name}`}
          className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-subtle-foreground hover:bg-muted data-[state=open]:border-primary data-[state=open]:bg-primary-50"
          onClick={(e) => e.stopPropagation()}
        >
          <Ellipsis className="size-[18px]" aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" aria-label="Aksi premi" className="w-[232px] text-left">
        <DropdownMenuItem className={itemClass} onSelect={() => onAction("detail", row)}>
          <Eye className="size-4" strokeWidth={1.5} aria-hidden />
          Lihat detail
        </DropdownMenuItem>
        <DropdownMenuItem className={itemClass} disabled={closed} onSelect={() => onAction("edit", row)}>
          <Pencil className="size-4" strokeWidth={1.5} aria-hidden />
          Edit premi
        </DropdownMenuItem>
        <DropdownMenuItem
          className={itemClass}
          disabled={closed}
          onSelect={() => onAction("toggle-reminder", row)}
        >
          {paused ? (
            <Play className="size-4" strokeWidth={1.5} aria-hidden />
          ) : (
            <Pause className="size-4" strokeWidth={1.5} aria-hidden />
          )}
          {paused ? "Lanjutkan pengingat Telegram" : "Jeda pengingat Telegram"}
        </DropdownMenuItem>
        <DropdownMenuItem className={itemClass} disabled={closed} onSelect={() => onAction("mark-paid", row)}>
          <CircleCheck className="size-4" strokeWidth={1.5} aria-hidden />
          <span className="flex flex-col gap-px">
            <span>{closed ? "Tandai cicilan lunas" : `Tandai cicilan ke-${row.paid + 1} lunas`}</span>
            <span className="text-[11px] font-normal text-muted-foreground">Hanya cicilan berikutnya</span>
          </span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="my-1.5" />
        <DropdownMenuItem
          className={cn(itemClass, "text-danger-foreground focus:text-danger-foreground [&_svg]:text-danger-foreground")}
          disabled={closed}
          onSelect={() => onAction("cancel", row)}
        >
          <Ban className="size-4" strokeWidth={1.5} aria-hidden />
          Batalkan premi
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PremiumRowMenu;
