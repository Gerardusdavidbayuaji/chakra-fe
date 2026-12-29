/** Escape karakter khusus Gridify (`,|()\/` dan operator) pada nilai filter dari input pengguna. */
export const gridifyEscape = (value: string) => value.replace(/([(),|\\/])/g, "\\$1");

/** Gabungkan beberapa kondisi Gridify dengan AND; kondisi kosong diabaikan. */
export const gridifyAnd = (...conditions: (string | false | null | undefined)[]) => {
  const parts = conditions.filter((c): c is string => !!c);
  return parts.length ? parts.join(",") : undefined;
};
