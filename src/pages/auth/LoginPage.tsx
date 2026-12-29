import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthAlert from "@/pages/auth/components/AuthAlert";
import AuthSplitLayout from "@/pages/auth/components/AuthSplitLayout";
import PasswordInput from "@/pages/auth/components/PasswordInput";
import { authErrorMessage } from "@/pages/auth/helpers";
import { useAuth } from "@/utils/states";

type LoginLocationState = { from?: string; passwordUpdated?: boolean } | null;

const LoginPage = () => {
  const location = useLocation();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const passwordUpdated = (location.state as LoginLocationState)?.passwordUpdated;
  const hasError = errorMessage !== null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);
    try {
      // Setelah berhasil, GuestRoute yang mengarahkan ke halaman asal / halaman awal role
      await signIn(email.trim(), password);
    } catch (error: unknown) {
      setErrorMessage(authErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthSplitLayout labelledBy="h-login">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <h1 id="h-login" className="text-[26px] font-extrabold tracking-[-0.02em]">
            Masuk
          </h1>
          <p className="text-sm text-muted-foreground">Gunakan email yang didaftarkan admin saat premi dibuat.</p>
        </div>

        {passwordUpdated && !hasError && (
          <AuthAlert tone="success">
            <strong>Kata sandi berhasil diperbarui.</strong> Masuk dengan kata sandi baru Anda.
          </AuthAlert>
        )}
        {hasError && (
          <AuthAlert tone="danger" id="login-error">
            {errorMessage}
          </AuthAlert>
        )}

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="login-email">Email</Label>
          <Input
            id="login-email"
            type="email"
            value={email}
            autoComplete="email"
            required
            aria-invalid={hasError || undefined}
            aria-describedby={hasError ? "login-error" : undefined}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 rounded-lg px-3.5 text-[15px]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Kata sandi</Label>
            <Link
              to="/forgot-password"
              state={{ email: email.trim() }}
              className="text-[13px] font-semibold text-primary hover:text-primary-hover"
            >
              Lupa kata sandi?
            </Link>
          </div>
          <PasswordInput
            id="login-password"
            value={password}
            autoComplete="current-password"
            required
            aria-invalid={hasError || undefined}
            aria-describedby={hasError ? "login-error" : undefined}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button type="submit" loading={isLoading} className="min-h-12 rounded-lg text-[15px]">
          Masuk
        </Button>

        <p className="border-t border-[#EEF2F8] pt-3 text-[13px] leading-normal text-muted-foreground">
          Belum punya akun? Akun dibuat otomatis saat admin mendaftarkan premi Anda. Hubungi agen jika email belum
          terdaftar.
        </p>
      </form>
    </AuthSplitLayout>
  );
};

export default LoginPage;
