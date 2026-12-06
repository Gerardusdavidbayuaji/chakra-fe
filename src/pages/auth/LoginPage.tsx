import { useState, type FormEvent } from "react";
import { Eye, EyeOff, CircleAlert } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "@/components/layout/Logo";
import BrandPanel from "@/pages/auth/components/BrandPanel";
import { LOGIN_DEMO } from "@/pages/auth/mockData";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState(LOGIN_DEMO.email);
  const [password, setPassword] = useState(LOGIN_DEMO.password);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // UI saja: kata sandi selain contoh demo dianggap salah.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    window.setTimeout(() => {
      setLoading(false);
      if (email === LOGIN_DEMO.email && password === LOGIN_DEMO.password) navigate("/");
      else setError(true);
    }, 800);
  };

  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-2">
      <BrandPanel />
      <section aria-labelledby="h-login" className="flex flex-col items-center justify-center gap-8 px-6 py-12 lg:px-10 xl:px-14">
        <Logo className="lg:hidden" />
        <form onSubmit={handleSubmit} className="flex w-full max-w-[400px] flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <h1 id="h-login" className="text-[26px] font-extrabold tracking-[-0.02em]">
              Masuk
            </h1>
            <p className="text-sm text-muted-foreground">Gunakan email yang didaftarkan admin saat premi dibuat.</p>
          </div>

          {error && (
            <div
              id="login-error"
              role="alert"
              className="flex gap-2.5 rounded-lg bg-danger px-3.5 py-3 text-[13px] leading-[1.45] text-[#912018]"
            >
              <CircleAlert className="size-[18px] shrink-0" strokeWidth={1.75} aria-hidden />
              <span>
                <strong>Email atau kata sandi salah.</strong> Periksa lagi, atau atur ulang kata sandi.
              </span>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="em">Email</Label>
            <Input
              id="em"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={error || undefined}
              aria-describedby={error ? "login-error" : undefined}
              className="h-12 rounded-lg px-3.5 text-[15px]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="pw">Kata sandi</Label>
              <Link to="#" className="text-[13px] font-semibold text-primary hover:text-primary-hover">
                Lupa kata sandi?
              </Link>
            </div>
            <div className="relative flex items-center">
              <Input
                id="pw"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={error || undefined}
                aria-describedby={error ? "login-error" : undefined}
                className="h-12 rounded-lg pl-3.5 pr-[52px] text-[15px]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                aria-pressed={showPassword}
                className="absolute right-1 flex h-10 w-11 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="size-[18px]" strokeWidth={1.75} aria-hidden />
                ) : (
                  <Eye className="size-[18px]" strokeWidth={1.75} aria-hidden />
                )}
              </button>
            </div>
          </div>

          <Button type="submit" loading={loading} className="min-h-12 rounded-lg text-[15px]">
            Masuk
          </Button>

          <p className="border-t border-[#EEF2F8] pt-3 text-[13px] leading-normal text-muted-foreground">
            Belum punya akun? Akun dibuat otomatis saat admin mendaftarkan premi Anda. Hubungi agen jika email belum
            terdaftar.
          </p>
        </form>
      </section>
    </div>
  );
};

export default LoginPage;
