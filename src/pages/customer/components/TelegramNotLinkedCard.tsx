import { Clock, ExternalLink, Send } from "lucide-react";

import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import QrCode from "@/pages/customer/components/QrCode";
import { TELEGRAM_MOCK, TELEGRAM_STEPS } from "@/pages/customer/mockData";

type propsTelegramNotLinkedCard = {
  secondsLeft: number;
  onRegenerate: () => void;
};

const formatCountdown = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

const TelegramNotLinkedCard = (props: propsTelegramNotLinkedCard) => {
  const { secondsLeft, onRegenerate } = props;

  return (
    <Card role="region" aria-labelledby="t1" className="flex flex-col gap-6 p-5 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-info text-info-foreground">
            <Send className="size-6" strokeWidth={1.5} aria-hidden />
          </span>
          <div className="flex flex-col gap-[3px]">
            <h2 id="t1" className="text-lg font-bold">
              Pengingat lewat Telegram
            </h2>
            <span className="text-[13px] text-muted-foreground">Bot resmi: {TELEGRAM_MOCK.bot}</span>
          </div>
        </div>
        <Pill kind="unlinked" />
      </div>

      <div className="flex flex-col items-stretch gap-7 sm:flex-row">
        <ol className="flex flex-1 flex-col gap-4">
          {TELEGRAM_STEPS.map((s) => (
            <li key={s.n} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-input bg-muted text-[13px] font-bold text-primary">
                {s.n}
              </span>
              <span className="flex flex-col gap-0.5 pt-[3px]">
                <span className="text-sm font-semibold">{s.t}</span>
                <span className="text-xs leading-[1.45] text-muted-foreground">{s.d}</span>
              </span>
            </li>
          ))}
          <li className="mt-1 list-none">
            <Button asChild size="lg" className="min-h-12 w-full gap-2">
              <a href={TELEGRAM_MOCK.botUrl} target="_blank" rel="noopener noreferrer">
                Buka di Telegram
                <ExternalLink aria-hidden />
              </a>
            </Button>
          </li>
        </ol>

        <div className="flex w-[196px] shrink-0 flex-col items-center gap-2.5 self-center sm:self-auto">
          <div
            role="img"
            aria-label="Kode QR berisi link yang sama dengan tombol"
            className="size-[196px] rounded-[14px] border bg-background p-3"
          >
            <QrCode />
          </div>
          <span className="text-center text-xs text-muted-foreground">Pindai dengan kamera ponsel</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-[#EEF2F8] pt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
          <span className="flex items-center gap-1.5 text-subtle-foreground">
            <Clock className="size-[15px]" strokeWidth={1.75} aria-hidden />
            <span>
              Link sekali pakai berlaku{" "}
              <strong className="text-foreground" aria-live="polite">
                {formatCountdown(secondsLeft)}
              </strong>
            </span>
          </span>
          <Button variant="ghost" size="sm" className="px-2.5" onClick={onRegenerate}>
            Buat link baru
          </Button>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-[#EEF2F8]">
          <div
            className="h-full bg-primary transition-[width] duration-1000 ease-linear"
            style={{ width: `${(secondsLeft / TELEGRAM_MOCK.totalSeconds) * 100}%` }}
          />
        </div>
      </div>
    </Card>
  );
};

export default TelegramNotLinkedCard;
