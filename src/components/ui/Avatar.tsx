import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const avatarVariants = cva(
  "flex shrink-0 items-center justify-center font-bold",
  {
    variants: {
      tone: {
        info: "bg-info text-info-foreground",
        violet: "bg-violet text-violet-foreground",
        neutral: "bg-neutral text-neutral-foreground",
      },
      size: {
        sm: "size-8 rounded-md text-xs",
        md: "size-[38px] rounded-md text-[13px]",
        lg: "size-12 rounded-lg text-base",
      },
    },
    defaultVariants: { tone: "info", size: "md" },
  }
);

type propsAvatar = VariantProps<typeof avatarVariants> & {
  /** Nama lengkap; inisial diambil dari dua kata pertama. */
  name: string;
  className?: string;
};

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

const Avatar = (props: propsAvatar) => {
  const { name, tone, size, className } = props;

  return (
    <span aria-hidden className={cn(avatarVariants({ tone, size }), className)}>
      {getInitials(name)}
    </span>
  );
};

export default Avatar;