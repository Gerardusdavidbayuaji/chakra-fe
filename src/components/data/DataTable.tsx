import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type DataTableColumn<T> = {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  align?: "left" | "right";
  className?: string;
};

type propsDataTable<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  loading?: boolean;
  /** Jumlah baris skeleton saat loading. */
  skeletonRows?: number;
  /** Ditampilkan bila rows kosong dan tidak loading (mis. <EmptyState />). */
  empty?: ReactNode;
  selectedKey?: string;
  onRowClick?: (row: T) => void;
  footer?: ReactNode;
  className?: string;
};

const DataTable = <T,>(props: propsDataTable<T>) => {
  const {
    columns,
    rows,
    rowKey,
    loading,
    skeletonRows = 5,
    empty,
    selectedKey,
    onRowClick,
    footer,
    className,
  } = props;

  const alignClass = (align?: "left" | "right") => (align === "right" ? "text-right" : undefined);

  if (!loading && rows.length === 0 && empty) {
    return (
      <div className={cn("overflow-hidden rounded-xl border bg-card shadow-card", className)}>
        {empty}
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden rounded-xl border bg-card shadow-card", className)}>
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-muted">
            {columns.map((col) => (
              <TableHead key={col.key} className={cn(alignClass(col.align), col.className)}>
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody aria-busy={loading || undefined}>
          {loading
            ? Array.from({ length: skeletonRows }, (_, i) => (
                <TableRow key={i} className="hover:bg-transparent">
                  {columns.map((col) => (
                    <TableCell key={col.key}>
                      <Skeleton className="h-4 w-full max-w-32" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : rows.map((row) => {
                const key = rowKey(row);
                return (
                  <TableRow
                    key={key}
                    data-state={selectedKey === key ? "selected" : undefined}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={cn(onRowClick && "cursor-pointer")}
                  >
                    {columns.map((col) => (
                      <TableCell key={col.key} className={cn(alignClass(col.align), col.className)}>
                        {col.cell(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
        </TableBody>
        {footer}
      </Table>
    </div>
  );
};

export default DataTable;