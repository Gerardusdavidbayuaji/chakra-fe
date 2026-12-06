import { useMemo, useState } from "react";
import { Eye, SearchX } from "lucide-react";

import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import Pagination from "@/components/data/Pagination";
import EmptyState from "@/components/feedback/EmptyState";
import SearchInput from "@/components/form/SearchInput";
import Avatar from "@/components/ui/Avatar";
import Pill from "@/components/ui/Pill";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import { USER_ROWS, type UserRow } from "@/pages/admin/mockData";

const PAGE_SIZE = 10;

const columns: DataTableColumn<UserRow>[] = [
  {
    key: "name",
    header: "Nama",
    className: "h-14",
    cell: (r) => (
      <span className="flex items-center gap-2.5">
        <Avatar name={r.name} size="sm" tone={r.role === "role_admin" ? "violet" : "info"} />
        <span className="font-semibold">{r.name}</span>
      </span>
    ),
  },
  { key: "email", header: "Email", className: "text-subtle-foreground", cell: (r) => r.email },
  { key: "role", header: "Peran", cell: (r) => <Pill kind={r.role} size="sm" /> },
  {
    key: "telegram",
    header: "Telegram",
    cell: (r) => (
      <span className="flex items-center gap-2">
        <Pill kind={r.handle ? "linked" : "unlinked"} />
        <span className="text-xs text-muted-foreground">{r.handle}</span>
      </span>
    ),
  },
  { key: "premi", header: "Premi aktif", align: "right", className: "font-semibold", cell: (r) => r.activePremi },
  { key: "joined", header: "Bergabung", className: "whitespace-nowrap text-subtle-foreground", cell: (r) => r.joined },
];

const Pengguna = () => {
  const [search, setSearch] = useState("");
  const [telegram, setTelegram] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return USER_ROWS.filter((u) => {
      if (telegram === "linked" && !u.handle) return false;
      if (telegram === "unlinked" && u.handle) return false;
      return !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    });
  }, [search, telegram]);

  const linkedCount = filtered.filter((u) => u.handle).length;
  const lastPage = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, lastPage);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <AdminLayout active="pengguna" title="Pengguna">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Cari nama atau email"
          className="min-w-[240px] flex-[1_1_300px] [&_input]:rounded-lg"
        />
        <div className="flex items-center gap-2 text-[13px] text-subtle-foreground">
          <span id="lbl-telegram">Telegram</span>
          <Select
            value={telegram}
            onValueChange={(v) => {
              setTelegram(v);
              setPage(1);
            }}
          >
            <SelectTrigger aria-labelledby="lbl-telegram" className="w-[164px] rounded-lg text-[13px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua</SelectItem>
              <SelectItem value="linked">Terhubung</SelectItem>
              <SelectItem value="unlinked">Belum terhubung</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Eye className="size-3.5" strokeWidth={1.75} aria-hidden />
          Hanya baca · akun dikelola di Supabase Auth
        </span>
      </div>

      <Card role="region" aria-label="Tabel pengguna" className="overflow-hidden">
        <DataTable
          className="rounded-none border-0 shadow-none [&_table]:min-w-[860px] [&_table]:text-[13px] [&_td]:px-4 [&_th]:px-4 [&_th]:text-xs"
          columns={columns}
          rows={pageRows}
          rowKey={(r) => r.id}
          empty={
            <EmptyState
              icon={SearchX}
              title="Pengguna tidak ditemukan"
              description="Ubah kata kunci atau filter Telegram."
            />
          }
        />
        <Pagination
          className="border-t px-[18px] py-3.5"
          page={currentPage}
          pageSize={PAGE_SIZE}
          total={filtered.length}
          onPageChange={setPage}
          unit={`pengguna · ${linkedCount} terhubung Telegram`}
        />
      </Card>
    </AdminLayout>
  );
};

export default Pengguna;
