import { ShieldCheck } from "lucide-react";

import InstallmentPreviewCard from "@/pages/auth/components/InstallmentPreviewCard";

/** Panel merek biru di sisi kiri halaman masuk. */
const BrandPanel = () => {
  return (
    <section
      aria-label="Tentang Chakra"
      className="hidden flex-col gap-10 bg-[linear-gradient(160deg,#2563EB_0%,#1F55D8_50%,#1A47BC_100%)] px-10 py-12 text-white lg:flex xl:px-14"
    >
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-md bg-white text-primary">
          <ShieldCheck className="size-[22px]" aria-hidden />
        </span>
        <span className="text-[19px] font-extrabold">Chakra</span>
      </div>
      <div className="flex max-w-[520px] flex-col gap-4">
        <h2 className="text-balance text-[40px] font-extrabold leading-[1.12] tracking-[-0.03em]">
          Premi dicicil per bulan, jadwalnya selalu jelas.
        </h2>
        <p className="text-base leading-[1.6] text-[#E3EBFF]">
          Lihat cicilan berikutnya dan sisa premi, bayar lewat Midtrans, dan terima pengingat di Telegram sebelum
          jatuh tempo.
        </p>
      </div>
      <InstallmentPreviewCard />
      <div className="flex-1" />
      <span className="text-xs text-[#C7D6FF]">
        Pembayaran diproses oleh Midtrans · Pengingat lewat @ChakraPremiBot
      </span>
    </section>
  );
};

export default BrandPanel;
