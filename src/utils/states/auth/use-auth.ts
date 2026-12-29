import { useContext } from "react";

import { AuthContext, type AuthContextValue } from "@/utils/states/auth/auth-context";

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth harus dipakai di dalam <AuthProvider>.");
  return context;
};
