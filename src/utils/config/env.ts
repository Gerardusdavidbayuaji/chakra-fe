/** Variabel lingkungan wajib (lihat .env.example). Dibaca sekali dan divalidasi saat aplikasi mulai. */
const REQUIRED = {
  VITE_API_URL: import.meta.env.VITE_API_URL,
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
} as const;

type EnvKey = keyof typeof REQUIRED;

const isPlaceholder = (value: string) => /REPLACE_ME|YOUR_PROJECT_REF/.test(value);

const isUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export type EnvProblem = { key: EnvKey; reason: string };

const validate = (): EnvProblem[] => {
  const problems: EnvProblem[] = [];
  for (const key of Object.keys(REQUIRED) as EnvKey[]) {
    const value = REQUIRED[key]?.trim() ?? "";
    if (!value) problems.push({ key, reason: "belum diisi" });
    else if (isPlaceholder(value)) problems.push({ key, reason: "masih berisi nilai contoh dari .env.example" });
    else if (key !== "VITE_SUPABASE_ANON_KEY" && !isUrl(value)) problems.push({ key, reason: "bukan URL http(s) yang valid" });
  }
  return problems;
};

export const ENV_PROBLEMS = validate();

export const isEnvValid = ENV_PROBLEMS.length === 0;

// Bila tidak valid, aplikasi menampilkan EnvErrorPage; nilai cadangan hanya agar modul lain tidak crash saat di-import.
export const env = {
  apiUrl: isEnvValid ? REQUIRED.VITE_API_URL : "http://localhost.invalid",
  supabaseUrl: isEnvValid ? REQUIRED.VITE_SUPABASE_URL : "http://localhost.invalid",
  supabaseAnonKey: isEnvValid ? REQUIRED.VITE_SUPABASE_ANON_KEY : "invalid",
};
