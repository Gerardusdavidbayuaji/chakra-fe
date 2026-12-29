import { Loader2 } from "lucide-react";

const PageLoader = () => {
  return (
    <div role="status" aria-live="polite" className="flex min-h-screen items-center justify-center bg-muted">
      <Loader2 className="size-8 animate-spin text-primary" aria-hidden />
      <span className="sr-only">Memuat…</span>
    </div>
  );
};

export default PageLoader;
