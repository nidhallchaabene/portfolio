import { currentRole, duties, incidentSteps, previousRole } from "@/data/experience";
import { CareerLine } from "./CareerLine";
import { Reveal } from "./Reveal";
import { CardTop, Chips, Counter, SectionHeading, twoDigits } from "./ui";

export function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <SectionHeading
          label="01 / EXPERIENCE"
          intro="Security and admin access in one person"
          title="No handoffs, no waiting"
        />

        <Reveal className="role-card">
          <div>
            <h3>{currentRole.title}</h3>
            <div className="meta">{currentRole.meta}</div>
          </div>
          <span className="badge-now">● CURRENT ROLE</span>
        </Reveal>

        <div className="grid4">
          {duties.map((duty, index) => (
            <Reveal key={duty.area} className="card">
              <CardTop left={duty.area} right={<Counter index={index} total={duties.length} />} />
              <div className="sub">{duty.tagline}</div>
              <h3>{duty.title}</h3>
              <p>{duty.text}</p>
              {duty.kpis && (
                <div className="kpi">
                  {duty.kpis.map((kpi) => (
                    <div key={kpi.label}>
                      <b>{kpi.value}</b>
                      <span>{kpi.label}</span>
                    </div>
                  ))}
                </div>
              )}
              {duty.tags && <Chips items={duty.tags} dim={duty.dimTags} />}
            </Reveal>
          ))}
        </div>

        <Reveal className="card life">
          <CardTop left="HOW AN INCIDENT MOVES" right={<span>ONE OWNER, START TO FINISH</span>} />
          <div className="life-steps">
            {incidentSteps.map((step, index) => (
              <div key={step.name} className={step.highlight ? "ls hl" : "ls"}>
                <div className="dot">{twoDigits(index + 1)}</div>
                <b>{step.name}</b>
                <small>{step.detail}</small>
              </div>
            ))}
          </div>
          <div className="life-foot">
            <span>MEAN TIME TO REMEDIATE</span>
            <b>&lt; 2 HOURS</b>
          </div>
        </Reveal>

        <CareerLine />

        <Reveal className="card prev">
          <CardTop left="BEFORE" right={<span>{previousRole.period}</span>} />
          <h3>{previousRole.title}</h3>
          <ul>
            {previousRole.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Chips items={previousRole.tags} />
        </Reveal>
      </div>
    </section>
  );
}
