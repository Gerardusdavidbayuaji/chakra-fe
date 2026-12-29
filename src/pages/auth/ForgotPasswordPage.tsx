import { useState, type FormEvent } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthAlert from "@/pages/auth/components/AuthAlert";
import AuthSplitLayout from "@/pages/auth/components/AuthSplitLayout";
import { authErrorMessage, RESET_PASSWORD_PATH } from "@/pages/auth/helpers";
import { supabase } from "@/utils/config";

const ForgotPasswordPage = () => {
  const location = useLocation();
  const [email, setEmail] = useState((location.state as { email?: string } | null)?.email ?? "");
  const [isLoading, setIsLoading] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const target = email.trim();
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(target, {
        redirectTo: `${window.location.origin}${RESET_PASSWORD_PATH}`,
      });
      if (error) throw error;
      setSentTo(target);
    } catch (error: unknown) {
      setErrorMessage(authErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthSplitLayout labelledBy="h-forgot">
      <div className="flex flex-col gap-5">
        <Link
          to="/login"
          className="flex items-center gap-1.5 self-start text-[13px] font-semibold text-subtle-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden />
          Kembali ke halaman masuk
        </Link>

        <div className="flex flex-col gap-1.5">
          <h1 id="h-forgot" className="text-[26px] font-extrabold tracking-[-0.02em]">
            Atur ulang kata sandi
          </h1>
          <p className="text-sm text-muted-foreground">
            Masukkan email akun Anda. Kami akan mengirim link untuk membuat kata sandi baru.
          </p>
        </div>

        {sentTo ? (
          <>
            {/* Pesan sama untuk email terdaftar maupun tidak, agar tidak membocorkan email yang terdaftar */}
            <AuthAlert tone="success">
              <strong>Periksa email Anda.</strong> Jika <strong>{sentTo}</strong> terdaftar, link atur ulang kata
              sandi sudah dikirim. Link hanya berlaku sebentar; periksa juga folder spam.
            </AuthAlert>
            <Button
              type="button"
              variant="secondary"
              onClick={() => setSentTo(null)}
              className="min-h-12 rounded-lg text-[15px]"
            >
              Kirim ulang ke email lain
            </Button>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {errorMessage && (
              <AuthAlert tone="danger" id="forgot-error">
                {errorMessage}
              </AuthAlert>
            )}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="forgot-email">Email</Label>
              <Input
                id="forgot-email"
                type="email"
                value={email}
                autoComplete="email"
                required
                autoFocus
                aria-invalid={errorMessage ? true : undefined}
                aria-describedby={errorMessage ? "forgot-error" : undefined}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-lg px-3.5 text-[15px]"
              />
            </div>
            <Button type="submit" loading={isLoading} className="min-h-12 rounded-lg text-[15px]">
              Kirim link atur ulang
            </Button>
          </form>
        )}
      </div>
    </AuthSplitLayout>
  );
};

export default ForgotPasswordPage;
