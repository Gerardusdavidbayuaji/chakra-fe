import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";

import { Toaster } from "@/components/ui/sonner";
import EnvErrorPage from "@/pages/EnvErrorPage";
import { ApiError, ENV_PROBLEMS, isEnvValid } from "@/utils/config";
import { AuthProvider } from "@/utils/states";
import "./styles/index.css";
import App from "./routes";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      // Error 4xx tidak akan berubah bila diulang; hanya ulangi error jaringan/5xx
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status >= 400 && error.status < 500) return false;
        return failureCount < 2;
      },
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isEnvValid ? (
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <App />
          <Toaster />
        </AuthProvider>
      </QueryClientProvider>
    ) : (
      <EnvErrorPage problems={ENV_PROBLEMS} />
    )}
  </StrictMode>
);
