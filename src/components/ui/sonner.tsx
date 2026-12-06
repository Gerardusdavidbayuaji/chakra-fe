import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

/** Toast kanan bawah, hilang dalam 5 detik, bisa ditutup. Pakai `toast` dari "sonner". */
const Toaster = (props: ToasterProps) => (
  <Sonner
    position="bottom-right"
    duration={5000}
    closeButton
    toastOptions={{
      classNames: {
        toast:
          "!rounded-[14px] !border !border-border !bg-popover !font-sans !text-sm !text-foreground !shadow-popover",
        description: "!text-muted-foreground",
      },
    }}
    {...props}
  />
);

export { Toaster };