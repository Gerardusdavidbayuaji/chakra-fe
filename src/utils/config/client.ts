import axios from "axios";

import { toApiError } from "@/utils/config/api-error";
import { env } from "@/utils/config/env";
import { SESSION_EXPIRED_PATH, sessionExpiredUrl } from "@/utils/config/session";
import { supabase } from "@/utils/config/supabase";

declare module "axios" {
  interface AxiosRequestConfig {
    /** Jangan arahkan ke halaman sesi berakhir saat 401 (mis. saat proses login sendiri). */
    skipSessionRedirect?: boolean;
  }
}

/** Satu-satunya instance axios untuk chakra-be. Path endpoint relatif, mis. `users/me`. */
export const axiosWithConfig = axios.create({
  baseURL: env.apiUrl,
  headers: { "Content-Type": "application/json" },
});

axiosWithConfig.interceptors.request.use(async (config) => {
  // getSession() mengembalikan token yang sudah di-refresh oleh supabase-js bila hampir kedaluwarsa
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosWithConfig.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    const apiError = toApiError(error);
    const config = axios.isAxiosError(error) ? error.config : undefined;
    const sentToken = !!config?.headers?.Authorization;

    // 401 dengan token yang sudah di-refresh berarti sesi ditolak BE: akhiri sesi lalu tampilkan halaman sesi berakhir
    if (
      apiError.status === 401 &&
      sentToken &&
      !config?.skipSessionRedirect &&
      window.location.pathname !== SESSION_EXPIRED_PATH
    ) {
      const from = window.location.pathname + window.location.search;
      await supabase.auth.signOut();
      window.location.assign(sessionExpiredUrl("token", from));
    }

    return Promise.reject(apiError);
  },
);
