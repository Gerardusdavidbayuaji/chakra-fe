import { useState, type ReactNode } from "react";
import { Lock } from "lucide-react";
import { toast } from "sonner";

import { formatRupiah } from "@/utils/formatter";
import { PILL_KINDS, type PillKind } from "@/utils/constants/pillKinds";
import ConfirmDialog from "@/components/feedback/ConfirmDialog";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import FormField from "@/components/form/FormField";
import SearchInput from "@/components/form/SearchInput";
import DataTable from "@/components/data/DataTable";
import FilterTabs from "@/components/data/FilterTabs";
import InfoRow from "@/components/data/InfoRow";
import InstallmentTable, { type Installment } from "@/components/data/InstallmentTable";
import Pagination from "@/components/data/Pagination";
import StatCard from "@/components/data/StatCard";
import MainLayout from "@/components/layout/MainLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import DatePicker from "@/components/ui/DatePicker";
import Progress from "@/components/ui/Progress";
import Stepper from "@/components/ui/Stepper";
import Timeline from "@/components/ui/Timeline";
import Pill from "@/components/ui/Pill";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent className="flex flex-col gap-4">{children}</CardContent>
  </Card>
);

const installments: Installment[] = [
  { no: 1, dueDate: "2026-08-15", amount: 1050000, status: "paid", paidAt: "2026-08-14" },
  { no: 2, dueDate: "2026-09-15", amount: 1050000, status: "paid", paidAt: "2026-09-15" },
  { no: 3, dueDate: "2026-10-15", amount: 1050000, status: "overdue" },
  { no: 4, dueDate: "2026-11-15", amount: 1050000, status: "pending" },
];

const people = [
  { id: "1", name: "Budi Santoso", amount: 925000, status: "overdue" as PillKind },
  { id: "2", name: "Rina Kartika Sari", amount: 1050000, status: "paid" as PillKind },
];

const ComponentsPreview = () => {
  const [date, setDate] = useState<Date>();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(11);
  const [size, setSize] = useState(10);
  const [dialog, setDialog] = useState(false);

  return (
    <MainLayout
      variant="admin"
      active="ringkasan"
      title="Komponen"
      user={{ name: "Dimas Prasetyo", email: "dimas.prasetyo@chakra.id", role: "admin" }}
      onLogout={() => toast("Keluar")}
      badges={{ teralokasi: "6" }}
    >
      <PageHeader
        title="Pratinjau komponen"
        description="Halaman internal untuk memeriksa semua komponen reusable."
        actions={<Button onClick={() => toast.success("Pembayaran diterima", { description: formatRupiah(1050000) })}>Tampilkan toast</Button>}
      />

      <Section title="Tombol">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Bayar sekarang</Button>
          <Button variant="secondary">Sekunder</Button>
          <Button variant="tonal">Tonal</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Batalkan premi</Button>
          <Button variant="destructiveOutline">Destruktif garis</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button loading>Membuat link…</Button>
          <Button disabled>Nonaktif</Button>
          <Button variant="secondary" disabled>
            <Lock aria-hidden />
            Terkunci
          </Button>
          <Button size="lg">52 · utama</Button>
          <Button size="sm">36 · tabel</Button>
          <Tooltip>
            <TooltipTrigger asChild>
              <span tabIndex={0}>
                <Button variant="secondary" size="sm" disabled>
                  <Lock aria-hidden />
                  Bayar
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>Bayar cicilan sebelumnya terlebih dahulu</TooltipContent>
          </Tooltip>
        </div>
      </Section>

      <Section title="Form">
        <div className="grid gap-5 md:grid-cols-3">
          <FormField label="Nama nasabah" hint="Teks bantuan">
            <Input placeholder="Nama nasabah" />
          </FormField>
          <FormField label="Tanggal jatuh tempo" error="Isi tanggal 1–31.">
            <Input defaultValue="34" />
          </FormField>
          <FormField label="Total premi">
            <Input value="Rp 12.600.000" disabled readOnly />
          </FormField>
          <FormField label="Pengingat">
            <Select defaultValue="all">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Pengingat: Semua</SelectItem>
                <SelectItem value="on">Aktif</SelectItem>
                <SelectItem value="off">Dijeda</SelectItem>
              </SelectContent>
            </Select>
          </FormField>
          <FormField label="Tanggal mulai">
            <DatePicker value={date} onChange={setDate} />
          </FormField>
          <FormField label="Catatan">
            <Textarea placeholder="Opsional" />
          </FormField>
        </div>
      </Section>

      <Section title="Pill status">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PILL_KINDS) as PillKind[]).map((k) => (
            <Pill key={k} kind={k} />
          ))}
        </div>
      </Section>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Belum teralokasi" value="6" hint="Rp 6.905.000 tertahan" tone="danger" />
        <StatCard label="Premi aktif" value="248" hint="9 dibuat bulan ini" />
        <StatCard label="Sisa premi" value={formatRupiah(8400000)} tone="primary" />
      </div>

      <Section title="Progres, stepper, linimasa">
        <Progress value={4} max={12} />
        <Progress value={4} max={12} variant="segment" />
        <Progress value={6} max={6} variant="segment" />
        <Stepper
          current={1}
          steps={[{ label: "Konfirmasi" }, { label: "Bayar" }, { label: "Menunggu" }, { label: "Selesai" }]}
        />
        <Timeline
          items={[
            { title: "Link pembayaran dibuat", time: "6 Des 2026, 16.38", tone: "primary" },
            { title: "Pembayaran diterima", description: "BCA Virtual Account", time: "6 Des 2026, 16.44", tone: "success" },
          ]}
        />
      </Section>

      <Section title="Tabel dan filter">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterTabs
            value={filter}
            onChange={setFilter}
            items={[
              { value: "all", label: "Semua", count: 268 },
              { value: "active", label: "Aktif", count: 248 },
              { value: "late", label: "Terlambat", count: 14 },
            ]}
          />
          <SearchInput value={search} onChange={setSearch} placeholder="Cari premi" className="w-64" />
        </div>
        <DataTable
          rows={people}
          rowKey={(r) => r.id}
          selectedKey="2"
          columns={[
            { key: "n", header: "Nasabah", cell: (r) => <span className="font-semibold">{r.name}</span> },
            { key: "a", header: "Nominal", cell: (r) => formatRupiah(r.amount), align: "right" },
            { key: "s", header: "Status", cell: (r) => <Pill kind={r.status} size="sm" /> },
          ]}
        />
        <DataTable rows={[]} rowKey={() => ""} loading columns={[{ key: "x", header: "Memuat", cell: () => null }]} />
        <Pagination page={page} pageSize={size} total={268} onPageChange={setPage} onPageSizeChange={setSize} unit="premi" />
        <InstallmentTable
          rows={installments}
          renderAction={(r) =>
            r.status === "pending" || r.status === "overdue" ? <Button size="sm">Bayar</Button> : null
          }
        />
      </Section>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <EmptyState title="Belum ada pembayaran" description="Riwayat muncul setelah cicilan pertama dibayar pada 25 Des 2026." />
        </Card>
        <Card>
          <ErrorState
            title="Jadwal cicilan gagal dimuat"
            description="Server tidak merespons. Data Anda aman; tidak ada pembayaran yang berubah."
            onRetry={() => toast.error("Masih gagal")}
            code="503 · ID permintaan 7f3a-91c2"
          />
        </Card>
      </div>

      <Section title="Dialog dan info">
        <dl className="max-w-sm divide-y">
          <InfoRow label="Total premi" value={formatRupiah(12600000)} />
          <InfoRow label="Sudah dibayar" value={formatRupiah(4200000)} />
          <InfoRow label="Sisa" value={formatRupiah(8400000)} />
        </dl>
        <div className="flex gap-3">
          <Button variant="destructiveOutline" onClick={() => setDialog(true)}>
            Batalkan premi
          </Button>
        </div>
        <ConfirmDialog
          open={dialog}
          onOpenChange={setDialog}
          title="Batalkan premi CHK-2026-00418?"
          description="8 cicilan yang belum lunas menjadi Dibatalkan, link pembayaran aktif dinonaktifkan, dan pengingat berhenti. Tindakan ini tidak bisa diurungkan."
          reasonLabel="Alasan pembatalan"
          confirmLabel="Batalkan premi"
          onConfirm={() => {
            setDialog(false);
            toast.success("Premi dibatalkan");
          }}
        />
        <Skeleton className="h-4 w-48" />
      </Section>
    </MainLayout>
  );
};

export default ComponentsPreview;