import { TriangleAlert } from "lucide-react";

import type { EnvProblem } from "@/utils/config";

type propsEnvErrorPage = {
  problems: EnvProblem[];
};

/** Ditampilkan sebagai ganti aplikasi bila variabel VITE_* belum lengkap. */
const EnvErrorPage = (props: propsEnvErrorPage) => {
  const { problems } = props;

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted p-4">
      <div role="alert" className="flex w-full max-w-[560px] flex-col gap-5 rounded-xl border bg-white p-7">
        <span className="flex size-12 items-center justify-center rounded-lg bg-danger text-danger-foreground">
          <TriangleAlert className="size-6" strokeWidth={1.5} aria-hidden />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-xl font-extrabold">Konfigurasi aplikasi belum lengkap</h1>
          <p className="text-sm leading-[1.6] text-subtle-foreground">
            Variabel lingkungan berikut perlu diperbaiki sebelum aplikasi bisa berjalan:
          </p>
        </div>
        <ul className="flex flex-col gap-2 rounded-lg bg-muted p-4 text-[13px]">
          {problems.map((p) => (
            <li key={p.key} className="flex flex-wrap gap-x-2">
              <code className="font-semibold text-foreground">{p.key}</code>
              <span className="text-subtle-foreground">{p.reason}</span>
            </li>
          ))}
        </ul>
        <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-[13px] leading-normal text-subtle-foreground">
          <li>
            Salin <code>.env.example</code> menjadi <code>.env</code> di root proyek.
          </li>
          <li>Isi nilainya (URL chakra-be dan kredensial Supabase yang sama dengan backend).</li>
          <li>Jalankan ulang dev server: Vite hanya membaca .env saat start.</li>
        </ol>
      </div>
    </main>
  );
};

export default EnvErrorPage;
