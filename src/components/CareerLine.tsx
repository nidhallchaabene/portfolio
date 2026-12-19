import { career } from "@/data/experience";
import { createCareerScale } from "@/lib/careerScale";
import { Reveal } from "./Reveal";
import { CardTop } from "./ui";

/** Space between the end of one job and the start of the next, in percent. */
const GAP = 0.8;

const percent = (value: number) => `${value.toFixed(2)}%`;

function Bar({
  kind,
  from,
  to,
  name,
  detail,
}: {
  kind: "work" | "nowb" | "study";
  from: number;
  to: number;
  name: string;
  detail: string;
}) {
  return (
    <div className={`bar ${kind}`} style={{ left: percent(from), width: percent(to - from) }}>
      <span className="bar-label">
        {name}
        <span className="bar-detail">{detail}</span>
      </span>
    </div>
  );
}

export function CareerLine() {
  const { firstYear, previous, current, study } = career;
  const scale = createCareerScale({
    firstYear,
    currentStart: current.start,
    currentWeight: career.currentWeight,
    now: new Date(),
  });

  return (
    <Reveal className="card tl" aria-label={career.summary}>
      <CardTop left="CAREER LINE" right={<span>{`${firstYear} → NOW`}</span>} />
      <div className="tl-row">
        <span>WORK</span>
        <div className="track">
          <Bar
            kind="work"
            from={scale.at(previous.start)}
            to={scale.at(previous.end) - GAP}
            name={previous.name}
            detail={previous.detail}
          />
          <Bar
            kind="nowb"
            from={scale.at(current.start)}
            to={100}
            name={current.name}
            detail={current.detail}
          />
        </div>
      </div>
      <div className="tl-row">
        <span>STUDY</span>
        <div className="track">
          <Bar
            kind="study"
            from={0}
            to={scale.at(study.end)}
            name={study.name}
            detail={study.detail}
          />
        </div>
      </div>
      <div className="years">
        <span />
        <div>
          {scale.years.map((year) => (
            <i key={year.label} style={{ left: percent(Math.max(year.left, 1.5)) }}>
              {year.label}
            </i>
          ))}
          <i style={{ left: "97%" }}>NOW</i>
        </div>
      </div>
      <ul className="tl-legend">
        {[current, previous, study].map((entry) => (
          <li key={entry.name}>
            <b>{entry.name}</b> · {entry.detail}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
