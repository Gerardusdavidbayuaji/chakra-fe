import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type propsPagination = {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
  /** Satuan pada teks ringkasan, mis. "premi" → "dari 268 premi". */
  unit?: string;
  className?: string;
};

/** [1, 2, 3, "…", 27] */
const getPages = (page: number, last: number): (number | "…")[] => {
  if (last <= 7) return Array.from({ length: last }, (_, i) => i + 1);
  const pages = new Set([1, last, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((p) => pages.add(p));
  if (page >= last - 2) [last - 3, last - 2, last - 1].forEach((p) => pages.add(p));
  const sorted = [...pages].filter((p) => p >= 1 && p <= last).sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ["…" as const, p] : [p]));
};

const navButton =
  "flex size-9 items-center justify-center rounded-md text-sm font-semibold text-subtle-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40";

const Pagination = (props: propsPagination) => {
  const {
    page,
    pageSize,
    total,
    onPageChange,
    onPageSizeChange,
    pageSizeOptions = [10, 25, 50],
    unit = "data",
    className,
  } = props;

  const last = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3", className)}>
      <p className="text-[13px] text-subtle-foreground">
        Menampilkan <strong className="font-semibold text-foreground">{from}–{to}</strong> dari {total} {unit}
      </p>

      <div className="flex items-center gap-4">
        {onPageSizeChange && (
          <div className="flex items-center gap-2 text-[13px] text-subtle-foreground">
            Baris
            <Select value={String(pageSize)} onValueChange={(v) => onPageSizeChange(Number(v))}>
              <SelectTrigger aria-label="Baris per halaman" className="h-9 w-[76px] text-[13px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizeOptions.map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <nav aria-label="Paginasi" className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Halaman sebelumnya"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className={navButton}
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          {getPages(page, last).map((p, i) =>
            p === "…" ? (
              <span key={`gap${i}`} aria-hidden className="flex size-9 items-center justify-center text-muted-foreground">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                aria-label={`Halaman ${p}`}
                aria-current={p === page ? "page" : undefined}
                onClick={() => onPageChange(p)}
                className={cn(navButton, p === page && "bg-primary text-primary-foreground hover:bg-primary")}
              >
                {p}
              </button>
            )
          )}
          <button
            type="button"
            aria-label="Halaman berikutnya"
            disabled={page >= last}
            onClick={() => onPageChange(page + 1)}
            className={navButton}
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Pagination;