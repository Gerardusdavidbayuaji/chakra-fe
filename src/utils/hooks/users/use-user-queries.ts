import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { listUsers, USERS_QUERY_KEY, type IUser, type ListUsersParams } from "@/utils/apis/users";

export const useUsers = (params?: ListUsersParams) =>
  useQuery({
    queryKey: [...USERS_QUERY_KEY, "list", params ?? {}],
    queryFn: () => listUsers(params),
    placeholderData: keepPreviousData,
  });

/**
 * Peta userId → user untuk menampilkan nama/email nasabah di data premi.
 * TODO(api): PremiumResponseDto belum membawa nama/email user; ini hanya memuat 100 user pertama.
 * Sebaiknya BE menambahkan userName/userEmail seperti UnappliedPaymentDto.
 */
export const useUserDirectory = () =>
  useQuery({
    queryKey: [...USERS_QUERY_KEY, "directory"],
    queryFn: () => listUsers({ size: 100 }),
    select: (result) => new Map<string, IUser>(result.data.map((u) => [u.id, u])),
    staleTime: 5 * 60 * 1000,
  });
