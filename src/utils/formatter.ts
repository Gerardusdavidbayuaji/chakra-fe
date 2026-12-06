const LOCALE = "id-ID";

/** 1050000 → "Rp 1.050.000" */
export const formatRupiah = (value: number) =>
  `Rp ${Math.round(value).toLocaleString(LOCALE)}`;

/** → "15 Des 2026" */
export const formatDate = (value: Date | string) =>
  new Date(value).toLocaleDateString(LOCALE, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** → "16.38" */
export const formatTime = (value: Date | string) =>
  new Date(value).toLocaleTimeString(LOCALE, {
    hour: "2-digit",
    minute: "2-digit",
  });

/** → "15 Des 2026, 16.38" */
export const formatDateTime = (value: Date | string) =>
  `${formatDate(value)}, ${formatTime(value)}`;