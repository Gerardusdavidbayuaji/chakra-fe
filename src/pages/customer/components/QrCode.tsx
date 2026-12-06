import { cn } from "@/lib/utils";

const SIZE = 25;

const finder = (r: number, c: number, r0: number, c0: number) => {
  const y = r - r0;
  const x = c - c0;
  if (y < 0 || x < 0 || y > 6 || x > 6) return null;
  if (y === 0 || y === 6 || x === 0 || x === 6) return true;
  return y >= 2 && y <= 4 && x >= 2 && x <= 4;
};

/** Pola QR tiruan (deterministik) seperti pada mockup; bukan kode QR yang bisa dipindai. */
const buildCells = () => {
  const cells: boolean[] = [];
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      let v = finder(r, c, 0, 0);
      if (v === null) v = finder(r, c, 0, SIZE - 7);
      if (v === null) v = finder(r, c, SIZE - 7, 0);
      const nearFinder = (r < 8 && c < 8) || (r < 8 && c > SIZE - 9) || (r > SIZE - 9 && c < 8);
      if (v === null) v = nearFinder ? false : r === 6 || c === 6 ? (r + c) % 2 === 0 : rnd() > 0.52;
      cells.push(v);
    }
  }
  return cells;
};

const CELLS = buildCells();

type propsQrCode = {
  /** Memudarkan kode dan menyembunyikannya dari pembaca layar (link kedaluwarsa). */
  faded?: boolean;
  className?: string;
};

const QrCode = (props: propsQrCode) => {
  const { faded, className } = props;

  return (
    <div
      aria-hidden={faded || undefined}
      className={cn("grid size-full", faded && "opacity-[0.12]", className)}
      style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}
    >
      {CELLS.map((on, i) => (
        <span key={i} className={on ? "bg-foreground" : undefined} />
      ))}
    </div>
  );
};

export default QrCode;
