"use client";

import { useEffect, useState } from "react";
import { terminalLines } from "@/data/site";

const TYPING_MS = 22;
const LINE_PAUSE_MS = 450;
const REPLAY_MS = 5000;

/** Types the example incident line by line, then starts again. */
export function Terminal() {
  const [position, setPosition] = useState({ line: 0, chars: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPosition({ line: terminalLines.length, chars: 0 });
      return;
    }

    let timer: ReturnType<typeof setTimeout>;
    const step = (line: number, chars: number) => {
      setPosition({ line, chars });
      if (line === terminalLines.length) {
        timer = setTimeout(step, REPLAY_MS, 0, 0);
      } else if (chars < terminalLines[line].text.length) {
        timer = setTimeout(step, TYPING_MS, line, chars + 1);
      } else {
        timer = setTimeout(step, LINE_PAUSE_MS, line + 1, 0);
      }
    };
    step(0, 0);
    return () => clearTimeout(timer);
  }, []);

  const finished = position.line === terminalLines.length;

  return (
    <div className="term" aria-label="Example of an incident handled from alert to remediation">
      <div className="term-h">
        <span>SOC://incident-flow</span>
        <b>LIVE</b>
      </div>
      <div className="term-b">
        {terminalLines.slice(0, position.line + 1).map((line, index) => (
          <div key={line.text} className={line.tone}>
            {index < position.line ? line.text : line.text.slice(0, position.chars)}
          </div>
        ))}
        {finished && (
          <div>
            <span className="caret" />
          </div>
        )}
      </div>
    </div>
  );
}
