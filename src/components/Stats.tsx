"use client";

import { useEffect, useState } from "react";
import { stats } from "@/data/site";
import { Reveal, useInView } from "./Reveal";

const DURATION_MS = 1300;

/** A number that counts up from zero once it is on screen. */
function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLElement>(0.4);
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / DURATION_MS));
      setValue(Math.round(end * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, end]);

  return (
    <b ref={ref}>
      {value.toLocaleString("en-US")}
      {suffix}
    </b>
  );
}

export function Stats() {
  return (
    <Reveal className="stats">
      {stats.map((stat) => (
        <div key={stat.label} className="stat">
          <div className="k">{stat.label}</div>
          {typeof stat.value === "number" ? (
            <CountUp end={stat.value} suffix={stat.suffix} />
          ) : (
            <b>{stat.value}</b>
          )}
          <span>{stat.caption}</span>
        </div>
      ))}
    </Reveal>
  );
}
