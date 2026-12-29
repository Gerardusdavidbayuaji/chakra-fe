import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import PageLoader from "@/components/feedback/PageLoader";
import AuthAlert from "@/pages/auth/components/AuthAlert";
import AuthSplitLayout from "@/pages/auth/components/AuthSplitLayout";
import PasswordInput from "@/pages/auth/components/PasswordInput";
import { authErrorMessage, PASSWORD_MIN_LENGTH } from "@/pages/auth/helpers";
import { useAuth } from "@/utils/states";
import { supabase } from "@/utils/config";

/** Error dari link Supabase dikirim lewat fragment (#error_description=...) atau query string. */
const readLinkError = () => {
  const hash = new URLSearchParams(window.location.hash.slice(1));
  const query = new URLSearchParams(window.location.search);
  return hash.get("error_description") ?? query.get("error_description");
};

const validate = (password: string, confirmation: string) => {
  if (password.length < PASSWORD_MIN_LENGTH) return `Kata sandi minimal ${PASSWORD_MIN_LENGTH} karakter.`;
  if (password !== confirmation) return "Konfirmasi kata sandi tidak sama.";
  return null;
};

/**
 * Tujuan link dari email "lupa kata sandi". supabase-js membaca token di URL dan membuat sesi pemulihan,
 * lalu halaman ini mengganti kata sandi lewat updateUser.
 */
const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const { status, session, signOut } = useAuth();
  const [linkError] = useState(readLinkError);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Tunggu supabase-js selesai membaca token pemulihan dari URL
  if (status === "loading" && !session) return <PageLoader />;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const invalid = validate(password, confirmation);
    if (invalid) {
      setErrorMessage(invalid);
      return;
    }
    setIsSaving(true);
    setErrorMessage(null);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      // Minta login ulang dengan kata sandi baru agar sesi pemulihan tidak dipakai lebih lama
      await signOut();
      navigate("/login", { replace: true, state: { passwordUpdated: true } });
    } catch (error: unknown) {
      setErrorMessage(authErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  if (linkError || !session) {
    return (
      <AuthSplitLayout labelledBy="h-reset">
        <div className="flex flex-col gap-5">
          <h1 id="h-reset" className="text-[26px] font-extrabold tracking-[-0.02em]">
            Link tidak berlaku
          </h1>
          <AuthAlert tone="danger">
            Link atur ulang kata sandi sudah kedaluwarsa, sudah dipakai, atau tidak lengkap. Minta link baru untuk
            melanjutkan.
          </AuthAlert>
          <Button asChild className="min-h-12 rounded-lg text-[15px]">
            <Link to="/forgot-password">Minta link baru</Link>
          </Button>
          <Link to="/login" className="self-center text-[13px] font-semibold text-primary hover:text-primary-hover">
            Kembali ke halaman masuk
          </Link>
        </div>
      </AuthSplitLayout>
    );
  }

  return (
    <AuthSplitLayout labelledBy="h-reset">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <div className="flex flex-col gap-1.5">
          <h1 id="h-reset" className="text-[26px] font-extrabold tracking-[-0.02em]">
            Buat kata sandi baru
          </h1>
          <p className="text-sm text-muted-foreground">
            Untuk akun <strong className="font-semibold text-foreground">{session.user.email}</strong>. Minimal{" "}
            {PASSWORD_MIN_LENGTH} karakter.
          </p>
        </div>

        {errorMessage && (
          <AuthAlert tone="danger" id="reset-error">
            {errorMessage}
          </AuthAlert>
        )}

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="reset-password">Kata sandi baru</Label>
          <PasswordInput
            id="reset-password"
            value={password}
            autoComplete="new-password"
            autoFocus
            aria-invalid={errorMessage ? true : undefined}
            aria-describedby={errorMessage ? "reset-error" : undefined}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="reset-confirmation">Ulangi kata sandi baru</Label>
          <PasswordInput
            id="reset-confirmation"
            value={confirmation}
            autoComplete="new-password"
            aria-invalid={errorMessage ? true : undefined}
            aria-describedby={errorMessage ? "reset-error" : undefined}
            onChange={(e) => setConfirmation(e.target.value)}
          />
        </div>

        <Button type="submit" loading={isSaving} className="min-h-12 rounded-lg text-[15px]">
          Simpan kata sandi
        </Button>
      </form>
    </AuthSplitLayout>
  );
};

export default ResetPasswordPage;
