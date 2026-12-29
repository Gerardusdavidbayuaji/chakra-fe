import { axiosWithConfig } from "@/utils/config";
import type { ApiResponse, PaginatedResult } from "@/utils/types/api";
import type { IUnappliedPayment, ListUnappliedPaymentsParams } from "./types";

export const listUnappliedPayments = async (
  params?: ListUnappliedPaymentsParams,
): Promise<PaginatedResult<IUnappliedPayment>> => {
  const response = await axiosWithConfig.get<ApiResponse<PaginatedResult<IUnappliedPayment>>>("payments/unapplied", {
    params,
  });
  return response.data.data;
};
