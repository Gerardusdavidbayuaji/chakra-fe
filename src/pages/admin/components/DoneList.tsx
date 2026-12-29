import Pill from "@/components/ui/Pill";
import { Card } from "@/components/ui/card";

export type DoneItem = {
  id: string;
  name: string;
  amount: string;
  kind: "allocated" | "refunded";
  detail: string;
  meta: string;
};

type propsDoneList = {
  title: string;
  items: DoneItem[];
  /** Tautan teks di kanan judul. */
  linkLabel?: string;
  onLinkClick?: () => void;
};

const DoneList = (props: propsDoneList) => {
  const { title, items, linkLabel, onLinkClick } = props;

  return (
    <Card role="region" aria-labelledby="h-done" className="pb-2 pt-1 shadow-none">
      <div className="flex items-center justify-between gap-3 px-5 py-3.5">
        <h2 id="h-done" className="text-[15px] font-bold">
          {title}
        </h2>
        {linkLabel && (
          <button type="button" onClick={onLinkClick} className="text-[13px] font-semibold text-primary hover:text-primary-hover">
            {linkLabel}
          </button>
        )}
      </div>
      <ul>
        {items.map((d) => (
          <li
            key={d.id}
            className="grid items-center gap-x-4 gap-y-2 border-t border-[#EEF2F8] px-5 py-3 text-[13px] sm:grid-cols-[minmax(0,1.4fr)_110px_minmax(0,1fr)_minmax(0,1.6fr)]"
          >
            <span className="flex flex-col gap-0.5">
              <span className="font-semibold">{d.name}</span>
              <span className="text-xs text-muted-foreground">{d.amount}</span>
            </span>
            <span>
              <Pill kind={d.kind} />
            </span>
            <span className="text-subtle-foreground">{d.detail}</span>
            <span className="text-xs text-muted-foreground">{d.meta}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default DoneList;
