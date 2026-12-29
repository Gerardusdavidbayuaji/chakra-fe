import type { ReactNode } from "react";
import { CircleAlert, CircleCheck, Info, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type AuthAlertTone = "danger" | "success" | "info";

const TONE: Record<AuthAlertTone, { icon: LucideIcon; className: string }> = {
  danger: { icon: CircleAlert, className: "bg-danger text-[#912018]" },
  success: { icon: CircleCheck, className: "bg-success text-success-foreground" },
  info: { icon: Info, className: "bg-muted text-subtle-foreground" },
};

type propsAuthAlert = {
  tone: AuthAlertTone;
  id?: string;
  children: ReactNode;
};

const AuthAlert = (props: propsAuthAlert) => {
  const { tone, id, children } = props;
  const { icon: Icon, className } = TONE[tone];

  return (
    <div
      id={id}
      role={tone === "danger" ? "alert" : "status"}
      className={cn("flex gap-2.5 rounded-lg px-3.5 py-3 text-[13px] leading-[1.45]", className)}
    >
      <Icon className="size-[18px] shrink-0" strokeWidth={1.75} aria-hidden />
      <span>{children}</span>
    </div>
  );
};

export default AuthAlert;
