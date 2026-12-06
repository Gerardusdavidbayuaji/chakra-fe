import Pill from "@/components/ui/Pill";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TELEGRAM_MOCK, TELEGRAM_REMINDERS } from "@/pages/customer/mockData";

type propsTelegramLinkedCard = {
  onTest: () => void;
  onDisconnect: () => void;
};

const TelegramLinkedCard = (props: propsTelegramLinkedCard) => {
  const { onTest, onDisconnect } = props;

  return (
    <Card role="region" aria-labelledby="t3" className="flex flex-col gap-5 p-5 sm:p-7">
      <div className="flex items-center justify-between">
        <h2 id="t3" className="text-base font-bold">
          Telegram
        </h2>
        <Pill kind="linked" />
      </div>

      <div className="flex items-center gap-3 rounded-lg bg-muted p-3.5">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-info text-sm font-bold text-info-foreground">
          {TELEGRAM_MOCK.initials}
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-bold">{TELEGRAM_MOCK.username}</span>
          <span className="text-xs text-muted-foreground">Terhubung {TELEGRAM_MOCK.linkedAt}</span>
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="mb-1 text-xs font-semibold text-muted-foreground">Anda akan menerima</h3>
        <ul className="flex flex-col">
          {TELEGRAM_REMINDERS.map((r) => (
            <li key={r.kind} className="flex items-center gap-2.5 border-b border-[#EEF2F8] py-2">
              <Pill kind={r.kind} size="sm" />
              <span className="text-[13px] text-subtle-foreground">{r.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex gap-2">
        <Button variant="secondary" className="flex-1" onClick={onTest}>
          Kirim pesan uji
        </Button>
        <Button
          variant="ghost"
          className="flex-1 text-danger-foreground hover:bg-danger"
          onClick={onDisconnect}
        >
          Putuskan
        </Button>
      </div>
    </Card>
  );
};

export default TelegramLinkedCard;
