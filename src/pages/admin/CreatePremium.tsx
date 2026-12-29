import { useMemo, useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { formatDate, formatRupiah } from "@/utils/formatter";
import FormField from "@/components/form/FormField";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import DatePicker from "@/components/ui/DatePicker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import AdminLayout from "@/pages/admin/components/AdminLayout";
import PrefixedInput from "@/pages/admin/components/PrefixedInput";
import SchedulePreview, { type Schedule } from "@/pages/admin/components/SchedulePreview";
import { CUSTOMERS_WITHOUT_PREMI, TODAY } from "@/pages/admin/mockData";

type FieldState = { message: string; error: boolean };

const lastDayOf = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
const groupDigits = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const CreatePremiumPage = () => {
  const navigate = useNavigate();
  const [customerId, setCustomerId] = useState(CUSTOMERS_WITHOUT_PREMI[0].id);
  const [total, setTotal] = useState("9000000");
  const [tenor, setTenor] = useState("12");
  const [dueDay, setDueDay] = useState("25");
  const [grace, setGrace] = useState("7");
  const [start, setStart] = useState<Date | undefined>(new Date(2026, 11, 20));
  const [submitting, setSubmitting] = useState(false);

  const customer = CUSTOMERS_WITHOUT_PREMI.find((c) => c.id === customerId) ?? CUSTOMERS_WITHOUT_PREMI[0];

  const totalN = parseInt(total, 10);
  const tenorN = parseInt(tenor, 10);
  const dayN = parseInt(dueDay, 10);
  const graceN = parseInt(grace, 10);

  const fields = useMemo(() => {
    const f = (message: string, error = false): FieldState => ({ message, error });
    const perMonthHint = Math.floor(totalN / tenorN / 100) * 100;
    return {
      total: !total
        ? f("Wajib diisi.", true)
        : totalN < 100000
          ? f("Minimal Rp 100.000.", true)
          : f(
              isNaN(tenorN) || tenorN < 1
                ? "Dibagi rata ke setiap cicilan."
                : `Sekitar ${formatRupiah(perMonthHint)} per bulan.`
            ),
      tenor: isNaN(tenorN)
        ? f("Wajib diisi.", true)
        : tenorN < 1 || tenorN > 60
          ? f("Tenor 1–60 bulan.", true)
          : f("Jumlah cicilan bulanan."),
      day: isNaN(dayN)
        ? f("Wajib diisi.", true)
        : dayN < 1 || dayN > 31
          ? f("Isi tanggal 1–31.", true)
          : dayN > 28
            ? f("Bulan yang lebih pendek jatuh tempo di hari terakhirnya.")
            : f("Berlaku setiap bulan."),
      grace: isNaN(graceN)
        ? f("Wajib diisi.", true)
        : graceN < 0 || graceN > 30
          ? f("Masa tenggang 0–30 hari.", true)
          : f("Hari setelah jatuh tempo sebelum dianggap terlambat."),
      start: !start
        ? f("Wajib diisi.", true)
        : start < TODAY
          ? f(`Tidak boleh sebelum hari ini (${formatDate(TODAY)}).`, true)
          : f("Cicilan pertama jatuh pada tanggal jatuh tempo berikutnya."),
    };
  }, [total, totalN, tenorN, dayN, graceN, start]);

  const coreOk = !fields.total.error && !fields.tenor.error && !fields.day.error && !fields.start.error;
  const hasError = !coreOk || fields.grace.error;

  const schedule = useMemo<Schedule | null>(() => {
    if (!coreOk || !start) return null;
    const base = Math.floor(totalN / tenorN / 100) * 100;
    const lastAmt = totalN - base * (tenorN - 1);
    const y = start.getFullYear();
    let m = start.getMonth();
    if (Math.min(dayN, lastDayOf(y, m)) < start.getDate()) m += 1;
    const g = fields.grace.error ? 0 : graceN;
    const rows = Array.from({ length: tenorN }, (_, i) => {
      const yy = y + Math.floor((m + i) / 12);
      const mm = (m + i) % 12;
      const ld = lastDayOf(yy, mm);
      const d = Math.min(dayN, ld);
      const isLast = i === tenorN - 1;
      return {
        no: i + 1,
        due: new Date(yy, mm, d),
        graceUntil: new Date(yy, mm, d + g),
        amount: isLast ? lastAmt : base,
        adjusted: dayN > ld,
        rounded: isLast && lastAmt !== base,
      };
    });
    return {
      rows,
      perMonth: base,
      total: totalN,
      roundNote:
        lastAmt !== base
          ? `Cicilan ke-${tenorN} dibulatkan menjadi ${formatRupiah(lastAmt)} agar total pas ${formatRupiah(totalN)}.`
          : undefined,
    };
  }, [coreOk, start, totalN, tenorN, dayN, graceN, fields.grace.error]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (hasError || submitting) return;
    setSubmitting(true);
    window.setTimeout(() => {
      toast.success("Premi dan jadwal dibuat", {
        description: `${customer.name} · ${formatRupiah(totalN)} · ${tenorN} bulan`,
      });
      navigate("/admin/premiums");
    }, 800);
  };

  return (
    <AdminLayout
      active="create"
      title="Buat premi"
      crumb={{ label: "Daftar premi", to: "/admin/premiums" }}
      className="flex-row flex-wrap items-start gap-6"
    >
      <Card className="min-w-0 flex-[1_1_420px]">
        <form aria-labelledby="h-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-6">
          <div className="flex flex-col gap-1">
            <h2 id="h-form" className="text-base font-bold">
              Data premi
            </h2>
            <span className="text-[13px] text-muted-foreground">Jadwal di samping ikut berubah saat Anda mengisi.</span>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="f-cust">Nasabah</Label>
            <Select value={customerId} onValueChange={setCustomerId}>
              <SelectTrigger id="f-cust" className="h-[52px] gap-2.5 px-3">
                <Search className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden />
                <span className="flex flex-1 flex-col gap-px">
                  <span className="text-sm font-semibold">{customer.name}</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    {customer.email} · belum punya premi
                  </span>
                </span>
              </SelectTrigger>
              <SelectContent>
                {CUSTOMERS_WITHOUT_PREMI.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name} · {c.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <FormField label="Total premi" hint={fields.total.error ? undefined : fields.total.message} error={fields.total.error ? fields.total.message : undefined}>
            <PrefixedInput
              prefix="Rp"
              type="text"
              inputMode="numeric"
              value={total ? groupDigits(String(totalN)) : ""}
              onChange={(e) => setTotal(e.target.value.replace(/\D/g, "").slice(0, 11))}
              className="text-[15px] font-semibold"
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Tenor (bulan)" hint={fields.tenor.error ? undefined : fields.tenor.message} error={fields.tenor.error ? fields.tenor.message : undefined}>
              <Input type="number" min={1} max={60} value={tenor} onChange={(e) => setTenor(e.target.value)} className="text-[15px] font-semibold" />
            </FormField>
            <FormField label="Tanggal jatuh tempo" hint={fields.day.error ? undefined : fields.day.message} error={fields.day.error ? fields.day.message : undefined}>
              <Input type="number" min={1} max={31} value={dueDay} onChange={(e) => setDueDay(e.target.value)} className="text-[15px] font-semibold" />
            </FormField>
            <FormField label="Masa tenggang (hari)" hint={fields.grace.error ? undefined : fields.grace.message} error={fields.grace.error ? fields.grace.message : undefined}>
              <Input type="number" min={0} max={30} value={grace} onChange={(e) => setGrace(e.target.value)} className="text-[15px] font-semibold" />
            </FormField>
            <FormField label="Tanggal mulai" hint={fields.start.error ? undefined : fields.start.message} error={fields.start.error ? fields.start.message : undefined}>
              <DatePicker
                value={start}
                onChange={setStart}
                minDate={TODAY}
                invalid={fields.start.error}
                className="text-sm font-semibold"
              />
            </FormField>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#EEF2F8] pt-4">
            <Button asChild variant="secondary" className="rounded-lg px-4">
              <Link to="/admin/premiums">Batal</Link>
            </Button>
            <Button type="submit" disabled={hasError} loading={submitting} className="rounded-lg">
              Buat premi &amp; jadwal
            </Button>
          </div>
        </form>
      </Card>

      <SchedulePreview schedule={schedule} />
    </AdminLayout>
  );
};

export default CreatePremiumPage;
