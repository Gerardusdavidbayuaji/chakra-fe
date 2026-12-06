import { useState, type ReactNode } from "react";
import { ArchiveRestore, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import SearchInput from "@/components/form/SearchInput";
import DataTable, { type DataTableColumn } from "@/components/data/DataTable";
import { STATUS_EMPTY_EMAIL, STATUS_SEARCH, STATUS_TABLE_COLUMNS } from "@/pages/auth/mockData";

const BOARD = "flex h-[520px] flex-col rounded-xl border bg-white";
// EmptyState/ErrorState dipusatkan; di papan ini rata kiri dengan ikon 56px.
const STATE_CLASS = cn(
  "h-full items-start justify-center gap-3.5 p-8 text-left md:px-8 md:py-10",
  "[&>span]:size-14 [&>span]:rounded-[14px] [&>span>svg]:size-7",
  "[&>div:nth-child(2)]:max-w-none [&>div:nth-child(2)]:gap-3.5 [&_h3]:text-lg [&_h3]:font-bold",
  "[&_p]:text-sm [&_p]:leading-[1.6] [&_p]:text-subtle-foreground"
);

const Board = ({ caption, children }: { caption: string; children: ReactNode }) => (
  <figure className="m-0 flex flex-col gap-3">
    <figcaption className="text-[13px] font-bold text-subtle-foreground">{caption}</figcaption>
    {children}
  </figure>
);

type SkeletonRow = { name: string; email: string };
const tableColumns: DataTableColumn<SkeletonRow>[] = STATUS_TABLE_COLUMNS.map((header, i) => ({
  key: String(i),
  header,
  cell: () => null,
}));

const ScreenStatesPage = () => {
  const [search, setSearch] = useState(STATUS_SEARCH.query);

  return (
    <div className="flex min-h-screen flex-col gap-7 bg-muted p-6 md:p-10">
      <header className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-extrabold tracking-[-0.02em]">Status layar</h1>
        <p className="text-sm text-subtle-foreground">
          Pola yang sama berlaku di semua layar: skeleton mengikuti bentuk konten, kosong menjelaskan langkah
          berikutnya, galat selalu punya tombol coba lagi.
        </p>
      </header>

      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
        <Board caption="Beranda nasabah · memuat">
          <div aria-busy="true" aria-label="Memuat tagihan" className={cn(BOARD, "animate-pulse gap-4 p-6")}>
            <div className="flex gap-2.5">
              <Skeleton className="h-3.5 w-[110px]" />
              <Skeleton className="h-3.5 w-[72px] rounded-full" />
            </div>
            <Skeleton className="h-3.5 w-[120px]" />
            <Skeleton className="h-11 w-60 rounded-md" />
            <Skeleton className="h-3.5 w-[200px]" />
            <div className="flex justify-end gap-2">
              <Skeleton className="h-12 w-[110px] rounded-lg" />
              <Skeleton className="h-12 w-[150px] rounded-lg bg-[#DCE5F3]" />
            </div>
            <Skeleton className="mt-2 h-2 rounded-full" />
            <div className="mt-2 flex flex-col gap-3.5 border-t border-[#EEF2F8] pt-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="size-3.5 rounded-full" />
                  <Skeleton className="h-3.5 flex-1" />
                  <Skeleton className="h-3.5 w-20" />
                </div>
              ))}
            </div>
          </div>
        </Board>

        <Board caption="Premi saya · kosong">
          <div className={BOARD}>
            <EmptyState
              icon={ShieldCheck}
              title="Belum ada premi di akun ini"
              className={cn(STATE_CLASS, "[&>span]:bg-info [&>span]:text-info-foreground")}
              description={
                <>
                  Premi muncul di sini setelah admin Chakra mendaftarkannya dengan email{" "}
                  <strong className="text-foreground">{STATUS_EMPTY_EMAIL}</strong>.
                  <span className="mt-3.5 block text-[13px] text-muted-foreground">
                    Sudah tanda tangan polis lebih dari 2 hari kerja? Hubungi agen Anda dan sebutkan nomor polis.
                  </span>
                </>
              }
              action={
                <Button asChild variant="secondary" className="mt-1.5 font-semibold">
                  <Link to="/telegram">Siapkan pengingat Telegram dulu</Link>
                </Button>
              }
            />
          </div>
        </Board>

        <Board caption="Jadwal cicilan · galat">
          <div className={BOARD}>
            <ErrorState
              title="Jadwal cicilan gagal dimuat"
              description="Server tidak merespons. Data Anda aman; tidak ada pembayaran yang berubah."
              onRetry={() => undefined}
              secondaryAction={
                <Button asChild variant="secondary" className="font-semibold">
                  <Link to="/">Ke beranda</Link>
                </Button>
              }
              code="503 · ID permintaan 7f3a-91c2"
              className={cn(STATE_CLASS, "[&>div:nth-child(3)]:justify-start [&>div:nth-child(3)]:gap-2 [&>div:nth-child(3)]:pt-1.5")}
            />
          </div>
        </Board>

        <Board caption="Belum teralokasi · antrean kosong">
          <div className={BOARD}>
            <EmptyState
              icon={ArchiveRestore}
              title="Semua pembayaran sudah teralokasi"
              description="Tidak ada pembayaran yang menunggu keputusan. Webhook Midtrans terakhir diterima 16.28 WIB."
              className={cn(STATE_CLASS, "[&>span]:bg-success [&>span]:text-success-foreground")}
              action={
                <Button asChild variant="secondary" className="mt-1.5 font-semibold">
                  <Link to="#">Lihat riwayat (24)</Link>
                </Button>
              }
            />
          </div>
        </Board>

        <Board caption="Daftar premi · tidak ada hasil">
          <div className={BOARD}>
            <div className="flex items-center gap-2 border-b p-4">
              <SearchInput value={search} onChange={setSearch} placeholder="Cari premi" className="flex-1" />
              <span className="flex h-8 items-center whitespace-nowrap rounded-full bg-info px-2.5 text-xs font-semibold text-info-foreground">
                {STATUS_SEARCH.filter}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-center gap-3 p-8">
              <h2 className="text-lg font-bold">Tidak ada premi yang cocok</h2>
              <p className="text-sm leading-[1.6] text-subtle-foreground">
                Tidak ada premi terlambat dengan nama, email, atau polis "{STATUS_SEARCH.query}". Ada 1 hasil untuk "
                {STATUS_SEARCH.suggestion}" di semua status.
              </p>
              <div className="mt-1 flex gap-2">
                <Button variant="tonal" onClick={() => setSearch(STATUS_SEARCH.suggestion)}>
                  Cari "{STATUS_SEARCH.suggestion}"
                </Button>
                <Button variant="secondary" onClick={() => setSearch("")}>
                  Hapus filter
                </Button>
              </div>
            </div>
          </div>
        </Board>

        <Board caption="Tabel admin · memuat">
          <div aria-busy="true" aria-label="Memuat tabel" className="h-[520px] overflow-hidden rounded-xl">
            <DataTable<SkeletonRow>
              columns={tableColumns}
              rows={[]}
              rowKey={(r) => r.email}
              loading
              skeletonRows={8}
              className="h-full"
            />
          </div>
        </Board>
      </div>
    </div>
  );
};

export default ScreenStatesPage;
