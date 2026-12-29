import { axiosWithConfig } from "@/utils/config";
import type { ApiResponse, PaginatedResult } from "@/utils/types/api";
import type { IInstallment, ListInstallmentsParams } from "./types";

export const listInstallments = async (params: ListInstallmentsParams): Promise<PaginatedResult<IInstallment>> => {
  const response = await axiosWithConfig.get<ApiResponse<PaginatedResult<IInstallment>>>("installments", { params });
  return response.data.data;
};

/** Seluruh jadwal cicilan satu premi (tenor ≤ 100 = batas size di BE), urut nomor cicilan. */
export const listAllInstallments = async (premiumId: string): Promise<IInstallment[]> => {
  const result = await listInstallments({ premiumId, size: 100, sort: "installmentNumber" });
  return [...result.data].sort((a, b) => a.installmentNumber - b.installmentNumber);
};

export const getInstallment = async (id: string): Promise<IInstallment> => {
  const response = await axiosWithConfig.get<ApiResponse<IInstallment>>(`installments/${id}`);
  return response.data.data;
};
