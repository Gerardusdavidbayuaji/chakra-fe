import { isAuthError } from "@supabase/supabase-js";

import { ApiError } from "@/utils/config";

export const PASSWORD_MIN_LENGTH = 8;

export const RESET_PASSWORD_PATH = "/atur-ulang-kata-sandi";

/** Pesan Bahasa Indonesia untuk error Supabase Auth & chakra-be pada halaman auth. */
export const authErrorMessage = (error: unknown): string => {
  if (isAuthError(error)) {
    switch (error.code) {
      case "invalid_credentials":
        return "Email atau kata sandi salah. Periksa lagi, atau atur ulang kata sandi.";
      case "email_not_confirmed":
        return "Email belum dikonfirmasi. Buka link konfirmasi yang dikirim ke email Anda.";
      case "over_email_send_rate_limit":
      case "over_request_rate_limit":
        return "Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.";
      case "same_password":
        return "Kata sandi baru harus berbeda dari kata sandi lama.";
      case "weak_password":
        return "Kata sandi terlalu lemah. Gunakan kombinasi huruf, angka, dan simbol.";
      case "session_not_found":
      case "session_expired":
        return "Sesi atur ulang kata sandi sudah berakhir. Minta link baru.";
      default:
        if (error.status === 0) return "Tidak dapat terhubung ke layanan login. Periksa koneksi Anda.";
        return error.message;
    }
  }

  if (error instanceof ApiError) {
    if (error.status === 401 || error.status === 403) {
      return "Login berhasil, tetapi akun Anda belum dikenali server Chakra. Hubungi admin.";
    }
    return error.message;
  }

  return error instanceof Error ? error.message : "Terjadi kesalahan. Coba lagi.";
};
