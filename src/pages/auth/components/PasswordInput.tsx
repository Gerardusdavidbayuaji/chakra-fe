import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type propsPasswordInput = Omit<ComponentProps<typeof Input>, "type">;

/** Input kata sandi dengan tombol tampilkan/sembunyikan. */
const PasswordInput = (props: propsPasswordInput) => {
  const { className, ...rest } = props;
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative flex items-center">
      <Input
        {...rest}
        type={isVisible ? "text" : "password"}
        className={cn("h-12 rounded-lg pl-3.5 pr-[52px] text-[15px]", className)}
      />
      <Button
        type="button"
        variant="ghost"
        aria-label={isVisible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
        aria-pressed={isVisible}
        onClick={() => setIsVisible((v) => !v)}
        className="absolute right-1 min-h-10 w-11 px-0 text-muted-foreground hover:text-foreground"
      >
        {isVisible ? (
          <EyeOff className="size-[18px]" strokeWidth={1.75} aria-hidden />
        ) : (
          <Eye className="size-[18px]" strokeWidth={1.75} aria-hidden />
        )}
      </Button>
    </div>
  );
};

export default PasswordInput;
