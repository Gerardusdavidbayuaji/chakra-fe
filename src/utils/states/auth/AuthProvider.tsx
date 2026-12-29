import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { clearActivity, markActivity, supabase, toApiError, type ApiError } from "@/utils/config";
import { AuthContext, type AuthContextValue, type AuthStatus } from "@/utils/states/auth/auth-context";
import { CURRENT_USER_QUERY_KEY, getCurrentUser } from "@/utils/apis/users";

type propsAuthProvider = {
  children: ReactNode;
};

const currentUserQueryKey = (authId: string | undefined) => [...CURRENT_USER_QUERY_KEY, authId] as const;

const AuthProvider = (props: propsAuthProvider) => {
  const { children } = props;
  const queryClient = useQueryClient();
  // undefined = sesi Supabase belum selesai dibaca dari storage
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [isSigningIn, setIsSigningIn] = useState(false);

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => setSession(data.session));

    const { data } = supabase.auth.onAuthStateChange((event, nextSession) => {
      // Link reset kata sandi membuat sesi baru: hitung sebagai aktivitas agar tidak langsung dianggap idle
      if (event === "PASSWORD_RECOVERY") markActivity();
      setSession(nextSession);
      if (!nextSession) queryClient.removeQueries({ queryKey: CURRENT_USER_QUERY_KEY });
    });

    return () => data.subscription.unsubscribe();
  }, [queryClient]);

  const authId = session?.user.id;

  const userQuery = useQuery({
    queryKey: currentUserQueryKey(authId),
    queryFn: () => getCurrentUser(),
    enabled: !!authId,
    staleTime: 5 * 60 * 1000,
  });

  const signIn = useCallback(
    async (email: string, password: string) => {
      setIsSigningIn(true);
      try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        markActivity();

        try {
          return await queryClient.fetchQuery({
            queryKey: currentUserQueryKey(data.user.id),
            // 401 di sini ditangani sebagai gagal login, bukan sesi berakhir
            queryFn: () => getCurrentUser({ skipSessionRedirect: true }),
          });
        } catch (profileError: unknown) {
          // Profil BE gagal dimuat: jangan biarkan sesi Supabase setengah login
          await supabase.auth.signOut();
          throw toApiError(profileError);
        }
      } finally {
        setIsSigningIn(false);
      }
    },
    [queryClient],
  );

  const signOut = useCallback(async () => {
    clearActivity();
    await supabase.auth.signOut();
    queryClient.clear();
  }, [queryClient]);

  const { refetch } = userQuery;
  const refetchUser = useCallback(() => void refetch(), [refetch]);

  const value = useMemo<AuthContextValue>(() => {
    const user = userQuery.data ?? null;
    const error: ApiError | null = userQuery.error ? toApiError(userQuery.error) : null;

    let status: AuthStatus;
    if (session === undefined) status = "loading";
    else if (!session) status = "unauthenticated";
    else if (user) status = "authenticated";
    else if (error) status = "error";
    else status = "loading";

    return {
      status,
      session: session ?? null,
      user,
      error,
      isAdmin: user?.role === "Admin",
      isSigningIn,
      signIn,
      signOut,
      refetchUser,
    };
  }, [session, userQuery.data, userQuery.error, isSigningIn, signIn, signOut, refetchUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
