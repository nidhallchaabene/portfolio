"use client";

import { useEffect, useState } from "react";

/** The current time in the given time zone, refreshed every 30 seconds. */
export function LocalClock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, [timeZone]);

  return <span>{time}</span>;
}
