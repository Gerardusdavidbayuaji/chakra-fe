import { Send } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

type propsTelegramBanner = {
  onDismiss: () => void;
};

const TelegramBanner = (props: propsTelegramBanner) => {
  const { onDismiss } = props;

  return (
    <section
      aria-label="Hubungkan Telegram"
      className="flex flex-wrap items-center gap-4 rounded-xl border border-dashed border-[#B9CBF2] bg-background px-5 py-4"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-info text-info-foreground">
        <Send className="size-[22px]" strokeWidth={1.5} aria-hidden />
      </span>
      <div className="flex flex-[1_1_320px] flex-col gap-0.5">
        <span className="text-sm font-bold">Terima pengingat jatuh tempo di Telegram</span>
        <span className="text-[13px] text-muted-foreground">
          Pengingat dikirim 7 hari dan 1 hari sebelum jatuh tempo. Butuh sekitar 1 menit.
        </span>
      </div>
      <div className="flex gap-2">
        <Button variant="ghost" className="rounded-md px-3.5 font-semibold text-subtle-foreground" onClick={onDismiss}>
          Nanti saja
        </Button>
        <Button asChild variant="tonal" className="rounded-md px-4">
          <Link to="/telegram">Hubungkan Telegram</Link>
        </Button>
      </div>
    </section>
  );
};

export default TelegramBanner;
