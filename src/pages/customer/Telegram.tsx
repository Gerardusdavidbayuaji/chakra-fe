import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";

import ConfirmDialog from "@/components/feedback/ConfirmDialog";
import CustomerLayout from "@/pages/customer/components/CustomerLayout";
import TelegramExpiredCard from "@/pages/customer/components/TelegramExpiredCard";
import TelegramLinkedCard from "@/pages/customer/components/TelegramLinkedCard";
import TelegramNotLinkedCard from "@/pages/customer/components/TelegramNotLinkedCard";
import { TELEGRAM_MOCK } from "@/pages/customer/mockData";

type TelegramStatus = "unlinked" | "expired" | "linked";

const FROM_PARAM: Record<string, TelegramStatus> = {
  kedaluwarsa: "expired",
  terhubung: "linked",
};

const Telegram = () => {
  const [params] = useSearchParams();
  // Parameter ?status=kedaluwarsa|terhubung hanya untuk mempratinjau varian mockup.
  const initial = FROM_PARAM[params.get("status") ?? ""] ?? "unlinked";
  const [status, setStatus] = useState<TelegramStatus>(initial);
  const [secondsLeft, setSecondsLeft] = useState(TELEGRAM_MOCK.initialSeconds);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    if (status !== "unlinked") return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          setStatus("expired");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [status]);

  const regenerate = () => {
    setSecondsLeft(TELEGRAM_MOCK.totalSeconds);
    setStatus("unlinked");
    toast.success("Link baru dibuat. Berlaku 15 menit.");
  };

  const disconnect = () => {
    setConfirmOpen(false);
    setSecondsLeft(TELEGRAM_MOCK.totalSeconds);
    setStatus("unlinked");
    toast.success("Telegram diputuskan. Pengingat tidak lagi dikirim ke Telegram.");
  };

  return (
    <CustomerLayout active="telegram" title="Telegram" telegramLinked={status === "linked"}>
      <div className="flex w-full flex-col gap-6 md:max-w-[640px]">
        {status === "unlinked" && <TelegramNotLinkedCard secondsLeft={secondsLeft} onRegenerate={regenerate} />}
        {status === "expired" && <TelegramExpiredCard onRegenerate={regenerate} />}
        {status === "linked" && (
          <TelegramLinkedCard
            onTest={() => toast.success(`Pesan uji dikirim ke ${TELEGRAM_MOCK.username}`)}
            onDisconnect={() => setConfirmOpen(true)}
          />
        )}
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Putuskan Telegram?"
        description="Pengingat jatuh tempo tidak akan dikirim lagi ke Telegram Anda. Anda bisa menghubungkannya kembali kapan saja."
        confirmLabel="Putuskan"
        onConfirm={disconnect}
      />
    </CustomerLayout>
  );
};

export default Telegram;
