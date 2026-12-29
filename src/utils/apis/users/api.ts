import type { AxiosRequestConfig } from "axios";

import { axiosWithConfig } from "@/utils/config";
import type { ApiResponse, PaginatedResult } from "@/utils/types/api";
import type { ICurrentUser, IUser, ListUsersParams } from "./types";

// Error sudah dinormalisasi menjadi ApiError oleh interceptor di @/utils/config/client.

export const getCurrentUser = async (config?: AxiosRequestConfig): Promise<ICurrentUser> => {
  const response = await axiosWithConfig.get<ApiResponse<ICurrentUser>>("users/me", config);
  return response.data.data;
};

export const listUsers = async (params?: ListUsersParams): Promise<PaginatedResult<IUser>> => {
  const response = await axiosWithConfig.get<ApiResponse<PaginatedResult<IUser>>>("users", { params });
  return response.data.data;
};
