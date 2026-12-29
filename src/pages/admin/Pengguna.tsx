import { useEffect, useState } from "react";
import { Eye, SearchX } from "lucide-react";

import { formatDate } from "@/utils/formatter";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import Pagination from "@/components/data/Pagination";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import SearchInput from "@/components/form/SearchInput";
import Avatar from "@/components/ui/Avatar";
import Pill from "@/components/ui/Pill";
import { Card } from "@/components/ui/card";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import { useUsers } from "@/utils/hooks/users/use-user-queries";
import { gridifyEscape } from "@/utils/config";
import type { IUser } from "@/utils/apis/users";

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 300;

// TODO(api): UserResponseDto belum membawa role, username Telegram, dan jumlah premi aktif
const columns: DataTableColumn<IUser>[] = [
  {
    key: "name",
    header: "Nama",
    className: "h-14",
    cell: (r) => (
      <span className="flex items-center gap-2.5">
        <Avatar name={r.name} size="sm" tone="info" />
        <span className="font-semibold">{r.name}</span>
      </span>
    ),
  },
  { key: "email", header: "Email", className: "text-subtle-foreground", cell: (r) => r.email },
  {
    key: "telegram",
    header: "Telegram",
    cell: (r) => <Pill kind={r.telegramChatId !== null ? "linked" : "unlinked"} />,
  },
  {
    key: "joined",
    header: "Bergabung",
    className: "whitespace-nowrap text-subtle-foreground",
    cell: (r) => formatDate(r.createdAt),
  },
];

const Pengguna = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [search]);

  const query = gridifyEscape(debouncedSearch);
  const usersQuery = useUsers({
    page,
    size: PAGE_SIZE,
    // =* adalah operator "contains" Gridify
    filters: query ? `(name=*${query}|email=*${query})` : undefined,
    sort: "createdAt desc",
  });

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
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Eye className="size-3.5" strokeWidth={1.75} aria-hidden />
          Hanya baca · akun dikelola di Supabase Auth
        </span>
      </div>

      <Card role="region" aria-label="Tabel pengguna" className="overflow-hidden">
        {usersQuery.isError ? (
          <ErrorState
            title="Gagal memuat pengguna"
            description={usersQuery.error.message}
            onRetry={() => void usersQuery.refetch()}
          />
        ) : (
          <>
            <DataTable
              className="rounded-none border-0 shadow-none [&_table]:min-w-[720px] [&_table]:text-[13px] [&_td]:px-4 [&_th]:px-4 [&_th]:text-xs"
              columns={columns}
              rows={usersQuery.data?.data ?? []}
              rowKey={(r) => r.id}
              loading={usersQuery.isPending}
              skeletonRows={PAGE_SIZE}
              empty={
                <EmptyState icon={SearchX} title="Pengguna tidak ditemukan" description="Ubah kata kunci pencarian." />
              }
            />
            <Pagination
              className="border-t px-[18px] py-3.5"
              page={page}
              pageSize={PAGE_SIZE}
              total={usersQuery.data?.count ?? 0}
              onPageChange={setPage}
              unit="pengguna"
            />
          </>
        )}
      </Card>
    </AdminLayout>
  );
};

export default Pengguna;
