import { Clock } from "lucide-react";

import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import QrCode from "@/pages/customer/components/QrCode";

type propsTelegramExpiredCard = {
  onRegenerate: () => void;
};

const TelegramExpiredCard = (props: propsTelegramExpiredCard) => {
  const { onRegenerate } = props;

  return (
    <Card role="region" aria-labelledby="t2" className="flex flex-col gap-5 p-5 sm:p-7">
      <div className="flex items-center justify-between">
        <h2 id="t2" className="text-base font-bold">
          Link sudah tidak berlaku
        </h2>
        <Pill kind="expired" />
      </div>
      <div className="relative size-[196px] self-center rounded-[14px] border p-3">
        <QrCode faded />
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-[13px] font-semibold text-neutral-foreground">
          <Clock className="size-7" strokeWidth={1.5} aria-hidden />
          Kedaluwarsa
        </span>
      </div>
      <p className="text-[13px] leading-[1.55] text-subtle-foreground">
        Demi keamanan, link hanya berlaku 15 menit dan sekali pakai. Buat link baru lalu ulangi langkahnya.
      </p>
      <Button size="lg" className="min-h-12" onClick={onRegenerate}>
        Buat link baru
      </Button>
    </Card>
  );
};

export default TelegramExpiredCard;
