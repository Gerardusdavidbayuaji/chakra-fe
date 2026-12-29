import type { PaginationParams } from "@/utils/types/api";

// Enum dikirim sebagai string (JsonStringEnumConverter di chakra-be)
export type UserRole = "User" | "Admin";

/** CurrentUserResponseDto — GET /users/me */
export interface ICurrentUser {
  id: string;
  name: string;
  email: string;
  supabaseAuthId: string | null;
  role: UserRole;
  telegramChatId: number | null;
  createdAt: string;
}

/** UserResponseDto — GET /users (admin) */
export interface IUser {
  id: string;
  name: string;
  email: string;
  telegramChatId: number | null;
  createdAt: string;
}

export type ListUsersParams = PaginationParams;
