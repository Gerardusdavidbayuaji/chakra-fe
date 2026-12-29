import { useState } from "react";

import { cn } from "@/lib/utils";
import { formatDate, formatRupiah } from "@/utils/formatter";
import EmptyState from "@/components/feedback/EmptyState";
import ErrorState from "@/components/feedback/ErrorState";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import CustomerLayout from "@/pages/customer/components/CustomerLayout";
import PremiumListRow, {
  PREMIUM_ROW_GRID,
  type PremiumListItem,
} from "@/pages/customer/components/PremiumListRow";
import SegmentedTabs from "@/pages/customer/components/SegmentedTabs";
import { daysUntil, summarize } from "@/pages/customer/helpers";
import { usePremiums } from "@/utils/hooks/premiums/use-premium-queries";
import { PREMIUM_STATUS_PILL, premiumCode, premiumTitle, type IPremium } from "@/utils/apis/premiums";

type Filter = "all" | "active" | "completed";

const buildItem = (p: IPremium): PremiumListItem => {
  const { total, remaining, percent, completed } = summarize(p);
  const nextNo = p.paidInstallmentCount + 1;

  let dueSub = "";
  if (p.status === "Cancelled") {
    dueSub = "Premi dibatalkan";
  } else if (p.nextDueDate) {
    const days = daysUntil(p.nextDueDate);
    const soon = days >= 0 && days <= 14 ? ` · ${days} hari lagi` : days < 0 ? ` · ${-days} hari lewat` : "";
    dueSub = `Cicilan ke-${nextNo} · ${formatRupiah(p.baseInstallmentAmount)}${soon}`;
  } else if (completed) {
    dueSub = "Semua cicilan lunas";
  }

  return {
    id: p.id,
    name: premiumTitle(p),
    polisNo: premiumCode(p),
    icon: "shield",
    completed,
    statusPill: PREMIUM_STATUS_PILL[p.status],
    paidCount: p.paidInstallmentCount,
    tenor: p.tenorMonths,
    percent,
    due: p.status === "Active" && p.nextDueDate ? formatDate(p.nextDueDate) : completed ? "Selesai" : "—",
    dueSub,
    remaining,
    total,
  };
};

const MyPremiumsPage = () => {
  const [filter, setFilter] = useState<Filter>("all");
  // Nasabah hanya punya sedikit premi: ambil semua sekaligus, filter di klien
  const { data, isPending, isError, error, refetch } = usePremiums({ size: 100, sort: "createdAt desc" });

  const premiums = data?.data ?? [];
  const items = premiums.map(buildItem);
  const active = items.filter((_, i) => premiums[i].status === "Active");
  const done = items.filter((_, i) => premiums[i].status === "Completed");
  const visible = filter === "all" ? items : filter === "active" ? active : done;
  const remainingActive = active.reduce((sum, i) => sum + i.remaining, 0);

  return (
    <CustomerLayout active="premiums" title="Premi saya" className="gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedTabs
          label="Filter status premi"
          value={filter}
          onChange={(v) => setFilter(v as Filter)}
          items={[
            { value: "all", label: "Semua", count: items.length },
            { value: "active", label: "Aktif", count: active.length },
            { value: "completed", label: "Lunas", count: done.length },
          ]}
        />
        <span className="text-[13px] text-muted-foreground">
          Sisa seluruh premi aktif{" "}
          <strong className="font-bold text-foreground">{formatRupiah(remainingActive)}</strong>
        </span>
      </div>

      <Card role="region" aria-label="Daftar premi" className="overflow-x-auto">
        <div className="min-w-[880px]">
          <div
            className={cn(
              PREMIUM_ROW_GRID,
              "rounded-t-xl border-b bg-[#F8FAFD] px-6 py-3 text-xs font-semibold text-muted-foreground"
            )}
          >
            <span>Premi</span>
            <span>Progres</span>
            <span>Jatuh tempo berikutnya</span>
            <span className="text-right">Sisa</span>
            <span />
          </div>

          {isPending ? (
            <div aria-busy="true">
              {Array.from({ length: 3 }, (_, i) => (
                <div key={i} className={cn(PREMIUM_ROW_GRID, "items-center border-b border-[#EEF2F8] px-6 py-5")}>
                  <div className="flex items-center gap-3.5">
                    <Skeleton className="size-11 rounded-lg" />
                    <div className="flex flex-col gap-2">
                      <Skeleton className="h-4 w-44" />
                      <Skeleton className="h-3 w-28" />
                    </div>
                  </div>
                  <Skeleton className="h-4 w-full max-w-40" />
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="ml-auto h-4 w-24" />
                  <span />
                </div>
              ))}
            </div>
          ) : isError ? (
            <ErrorState title="Gagal memuat premi" description={error.message} onRetry={() => void refetch()} />
          ) : visible.length === 0 ? (
            <EmptyState
              title="Belum ada premi"
              description={
                items.length === 0 ? "Belum ada premi yang terdaftar di akun Anda." : "Tidak ada premi dengan status ini."
              }
            />
          ) : (
            visible.map((item) => <PremiumListRow key={item.id} item={item} />)
          )}
        </div>
      </Card>

      <p className="text-xs text-muted-foreground">
        Premi didaftarkan oleh admin Chakra. Ada premi yang belum muncul? Hubungi agen Anda dengan menyebutkan nomor
        polis.
      </p>
    </CustomerLayout>
  );
};

export default MyPremiumsPage;
