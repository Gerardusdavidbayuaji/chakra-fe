import { axiosWithConfig } from "@/utils/config";
import type { ApiResponse, PaginatedResult } from "@/utils/types/api";
import type { IPremium, ListPremiumsParams } from "./types";

export const listPremiums = async (params?: ListPremiumsParams): Promise<PaginatedResult<IPremium>> => {
  const response = await axiosWithConfig.get<ApiResponse<PaginatedResult<IPremium>>>("premiums", { params });
  return response.data.data;
};

export const getPremium = async (id: string): Promise<IPremium> => {
  const response = await axiosWithConfig.get<ApiResponse<IPremium>>(`premiums/${id}`);
  return response.data.data;
};
