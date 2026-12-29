import { createContext } from "react";
import type { Session } from "@supabase/supabase-js";

import type { ApiError } from "@/utils/config";
import type { ICurrentUser } from "@/utils/apis/users";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated" | "error";

export type AuthContextValue = {
  status: AuthStatus;
  session: Session | null;
  user: ICurrentUser | null;
  /** Error saat memuat /users/me (mis. BE mati). */
  error: ApiError | null;
  isAdmin: boolean;
  /** true selama signIn() berjalan; halaman login tetap ditampilkan. */
  isSigningIn: boolean;
  /** Login Supabase lalu memuat profil dari BE; mengembalikan user agar pemanggil bisa mengarahkan per role. */
  signIn: (email: string, password: string) => Promise<ICurrentUser>;
  signOut: () => Promise<void>;
  refetchUser: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
