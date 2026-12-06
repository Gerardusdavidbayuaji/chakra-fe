import { useState, type ReactNode } from "react";

import FormField from "@/components/form/FormField";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

type propsConfirmDialog = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  /** Tombol konfirmasi merah. Default true. */
  destructive?: boolean;
  /** Bila diisi, muncul kolom alasan yang wajib diisi. */
  reasonLabel?: string;
  loading?: boolean;
  onConfirm: (reason: string) => void;
};

const ConfirmDialog = (props: propsConfirmDialog) => {
  const {
    open,
    onOpenChange,
    title,
    description,
    confirmLabel,
    cancelLabel = "Kembali",
    destructive = true,
    reasonLabel,
    loading,
    onConfirm,
  } = props;
  const [reason, setReason] = useState("");
  const needsReason = Boolean(reasonLabel);

  const handleOpenChange = (next: boolean) => {
    if (loading) return;
    if (!next) setReason("");
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent hideClose={loading}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {needsReason && (
          <FormField label={reasonLabel!} required>
            <Textarea value={reason} onChange={(e) => setReason(e.target.value)} />
          </FormField>
        )}

        <DialogFooter>
          <Button variant="secondary" disabled={loading} onClick={() => handleOpenChange(false)}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "destructive" : "default"}
            loading={loading}
            disabled={needsReason && !reason.trim()}
            onClick={() => onConfirm(reason.trim())}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;