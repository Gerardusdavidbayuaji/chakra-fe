import axios from "axios";

import type { ApiErrorResponse, ValidationError } from "@/utils/types/api";

/** Error seragam dari lapisan API: status HTTP, pesan dari BE, dan error validasi per field. */
export class ApiError extends Error {
  readonly status: number;
  readonly errors: ValidationError[];

  constructor(message: string, status: number, errors: ValidationError[] = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }

  /** Error validasi (400) sebagai map field → pesan, siap dipakai react-hook-form `setError`. */
  get fieldErrors(): Record<string, string> {
    return Object.fromEntries(this.errors.map((e) => [e.field, e.message]));
  }
}

export const toApiError = (error: unknown): ApiError => {
  if (error instanceof ApiError) return error;

  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (!error.response) return new ApiError("Tidak dapat terhubung ke server. Periksa koneksi Anda.", 0);

    const { status, data } = error.response;
    return new ApiError(data?.message ?? error.message, status, data?.errors ?? []);
  }

  return new ApiError(error instanceof Error ? error.message : "Terjadi kesalahan.", 0);
};
