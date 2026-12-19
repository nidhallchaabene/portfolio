import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Opens another website, or a file, in a new tab. */
export const newTab = { target: "_blank", rel: "noopener" } as const;

/** 1 -> "01" */
export const twoDigits = (n: number) => String(n).padStart(2, "0");

export function Chips({ items, dim = false }: { items: string[]; dim?: boolean }) {
  return (
    <div className="chips">
      {items.map((item) => (
        <span key={item} className={dim ? "chip dim" : "chip"}>
          {item}
        </span>
      ))}
    </div>
  );
}

/** The small line at the top of a card, with text on each side. */
export function CardTop({ left, right }: { left: string; right: ReactNode }) {
  return (
    <div className="card-top">
      <span>{left}</span>
      {right}
    </div>
  );
}

/** "01 /04" */
export function Counter({ index, total }: { index: number; total: number }) {
  return (
    <span className="n">
      {twoDigits(index + 1)} <i>/{twoDigits(total)}</i>
    </span>
  );
}

export function SectionHeading({
  label,
  intro,
  title,
}: {
  label: string;
  intro: string;
  title: string;
}) {
  return (
    <Reveal className="sec-head">
      <div className="sec-label">{label}</div>
      <div className="h-light">{intro}</div>
      <h2>{title}</h2>
    </Reveal>
  );
}
