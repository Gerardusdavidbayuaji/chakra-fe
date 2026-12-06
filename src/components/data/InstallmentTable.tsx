import type { ReactNode } from "react";

import { formatDate, formatRupiah } from "@/utils/formatter";
import type { PillKind } from "@/utils/constants/pillKinds";
import { TableCell, TableFooter, TableRow } from "@/components/ui/table";
import Pill from "@/components/ui/Pill";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";

export type Installment = {
  no: number;
  dueDate: string;
  amount: number;
  status: PillKind;
  paidAt?: string;
};

type propsInstallmentTable = {
  rows: Installment[];
  loading?: boolean;
  /** Kolom "Aksi" hanya muncul bila diberikan (beda untuk nasabah dan admin). */
  renderAction?: (row: Installment) => ReactNode;
  className?: string;
};

const InstallmentTable = (props: propsInstallmentTable) => {
  const { rows, loading, renderAction, className } = props;

  const columns: DataTableColumn<Installment>[] = [
    { key: "no", header: "No.", cell: (r) => r.no, className: "w-16 font-semibold" },
    { key: "due", header: "Jatuh tempo", cell: (r) => formatDate(r.dueDate) },
    { key: "amount", header: "Nominal", cell: (r) => formatRupiah(r.amount), className: "font-bold" },
    { key: "status", header: "Status", cell: (r) => <Pill kind={r.status} size="sm" /> },
    {
      key: "paidAt",
      header: "Dibayar pada",
      cell: (r) => (r.paidAt ? formatDate(r.paidAt) : "—"),
      className: "text-subtle-foreground",
    },
  ];
  if (renderAction) {
    columns.push({ key: "action", header: "Aksi", cell: renderAction, align: "right" });
  }

  const paid = rows.filter((r) => r.status === "paid").length;
  const total = rows.reduce((sum, r) => sum + r.amount, 0);

  return (
    <DataTable
      className={className}
      columns={columns}
      rows={rows}
      rowKey={(r) => String(r.no)}
      loading={loading}
      footer={
        <TableFooter>
          <TableRow className="hover:bg-muted">
            <TableCell colSpan={columns.length - 1} className="text-[13px] font-medium text-subtle-foreground">
              {rows.length} cicilan · {paid} lunas · {rows.length - paid} tersisa
            </TableCell>
            <TableCell className="text-right">Total {formatRupiah(total)}</TableCell>
          </TableRow>
        </TableFooter>
      }
    />
  );
};

export default InstallmentTable;