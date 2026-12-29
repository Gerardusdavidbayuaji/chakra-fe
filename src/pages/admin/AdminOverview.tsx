import { ArrowRight, Clock, Inbox } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";
import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import { REJECTION_REASONS, TODO_ITEMS, WEEK_DUE } from "@/pages/admin/mockData";

const TONE = {
  danger: "bg-danger text-danger-foreground",
  warning: "bg-warning text-warning-foreground",
  neutral: "bg-neutral text-neutral-foreground",
};

const maxWeek = Math.max(...WEEK_DUE.map((w) => w.n));

const AdminOverviewPage = () => {
  return (
    <AdminLayout active="overview" title="Ringkasan" className="gap-6">
      <p className="text-[13px] text-muted-foreground">Minggu, 6 Desember 2026 · data per 16.30 WIB</p>

      <div className="flex flex-wrap items-stretch gap-6">
        <Card
          aria-labelledby="h-un"
          role="region"
          className="flex min-w-0 flex-[1.7_1_560px] flex-wrap gap-8 p-5 sm:p-7"
        >
          <div className="flex flex-[1_1_240px] flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-lg bg-warning text-warning-foreground">
                <Inbox className="size-5" strokeWidth={1.5} aria-hidden />
              </span>
              <h2 id="h-un" className="text-[15px] font-semibold">
                Pembayaran belum teralokasi
              </h2>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-[80px] font-extrabold leading-[0.9] tracking-[-0.04em]">6</span>
              <span className="text-sm font-semibold text-subtle-foreground">perlu keputusan</span>
            </div>
            <span className="text-sm text-subtle-foreground">
              <strong className="text-lg font-extrabold text-foreground">Rp 6.905.000</strong> tertahan
            </span>
            <span className="flex items-center gap-1.5 text-[13px] text-warning-foreground">
              <Clock className="size-3.5" strokeWidth={1.75} aria-hidden />
              Tertua 3 hari (masuk 3 Des 2026)
            </span>
            <div className="flex-1" />
            <Button asChild size="lg" className="min-h-12 self-start rounded-lg">
              <Link to="/admin/unallocated-payments">
                Buka antrean
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>

          <div className="flex flex-[1.2_1_300px] flex-col">
            <span className="border-b border-[#EEF2F8] pb-2 text-xs font-semibold text-muted-foreground">
              Alasan ditolak otomatis
            </span>
            {REJECTION_REASONS.map((r) => (
              <div
                key={r.kind}
                className="flex min-h-12 items-center justify-between gap-3 border-b border-[#EEF2F8]"
              >
                <Pill kind={r.kind} />
                <span className="flex items-baseline gap-2.5">
                  <span className="text-xs text-muted-foreground">{r.amount}</span>
                  <span className="min-w-4 text-right text-base font-extrabold">{r.n}</span>
                </span>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
          <Card className="flex-1 transition-colors hover:bg-muted/40">
            <Link to="/admin/premiums" className="flex h-full flex-col gap-2.5 p-[22px]">
              <span className="flex items-center justify-between">
                <span className="text-sm font-semibold">Cicilan terlambat</span>
                <Pill kind="overdue" size="sm" />
              </span>
              <span className="flex items-baseline gap-2.5">
                <span className="text-[40px] font-extrabold leading-none tracking-[-0.03em] text-danger-foreground">
                  17
                </span>
                <span className="text-[13px] text-subtle-foreground">dari 14 nasabah</span>
              </span>
              <span className="text-[13px] text-muted-foreground">
                Rp 19.430.000 lewat masa tenggang · 3 baru sejak kemarin
              </span>
            </Link>
          </Card>
          <Card className="flex-1 transition-colors hover:bg-muted/40">
            <Link to="/admin/premiums" className="flex h-full flex-col gap-2.5 p-[22px]">
              <span className="text-sm font-semibold">Premi aktif</span>
              <span className="flex items-baseline gap-2.5">
                <span className="text-[40px] font-extrabold leading-none tracking-[-0.03em]">248</span>
                <span className="text-[13px] text-subtle-foreground">premi</span>
              </span>
              <span className="text-[13px] text-muted-foreground">9 dibuat bulan ini · 2 pengingat dijeda</span>
            </Link>
          </Card>
        </div>
      </div>

      <div className="flex flex-wrap items-start gap-6">
        <Card role="region" aria-labelledby="h-todo" className="min-w-0 flex-[1.7_1_560px]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-6 pb-3 pt-5">
            <h2 id="h-todo" className="text-[15px] font-semibold">
              Perlu tindakan
            </h2>
            <span className="text-xs text-muted-foreground">Diurutkan dari yang paling lama</span>
          </div>
          <ul>
            {TODO_ITEMS.map((t) => (
              <li key={t.title} className="flex items-center gap-3.5 border-t border-[#EEF2F8] px-6 py-3.5">
                <span className={cn("flex size-9 flex-none items-center justify-center rounded-md", TONE[t.tone])}>
                  <t.icon className="size-[18px]" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-semibold">{t.title}</span>
                  <span className="text-xs text-muted-foreground">{t.meta}</span>
                </span>
                <Button asChild variant="secondary" size="sm" className="shrink-0 rounded-md">
                  <Link to={t.to}>{t.action}</Link>
                </Button>
              </li>
            ))}
          </ul>
        </Card>

        <Card
          role="region"
          aria-labelledby="h-week"
          className="flex min-w-0 flex-[1_1_300px] flex-col gap-4 px-6 pb-6 pt-5"
        >
          <div className="flex flex-col gap-1">
            <h2 id="h-week" className="text-[15px] font-semibold">
              Jatuh tempo 7 hari ke depan
            </h2>
            <span className="text-[13px] text-muted-foreground">
              <strong className="text-foreground">48 cicilan</strong> · Rp 51.240.000
            </span>
          </div>
          <ul className="flex flex-col gap-2.5">
            {WEEK_DUE.map((w) => (
              <li key={w.d} className="grid grid-cols-[64px_minmax(0,1fr)_28px] items-center gap-2.5 text-xs">
                <span className="font-medium text-subtle-foreground">{w.d}</span>
                <span title={w.amount} className="flex h-3.5 overflow-hidden rounded-sm bg-primary-50">
                  <span
                    className="rounded-sm bg-primary"
                    style={{ width: `${Math.round((w.n / maxWeek) * 100)}%` }}
                  />
                </span>
                <span className="text-right font-bold">{w.n}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminOverviewPage;
