import { about, leftSkills, rightSkills, type SkillGroup } from "@/data/skills";
import { site } from "@/data/site";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Shield } from "./Shield";
import { CardTop, Chips, SectionHeading } from "./ui";

function SkillColumn({ side, groups }: { side: "l" | "r"; groups: SkillGroup[] }) {
  return (
    <div className={`sk-col ${side}`}>
      {groups.map((group) => (
        <div key={group.title} className="sk">
          <h4>
            <em>
              <Icon name={group.icon} />
            </em>
            {group.title}
          </h4>
          <Chips items={group.skills} dim={group.dim} />
        </div>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHeading
          label="03 / SKILLS & ABOUT"
          intro="One defender"
          title="Every surface I cover"
        />

        <Reveal className="shield-map">
          <SkillColumn side="l" groups={leftSkills} />
          <Shield />
          <SkillColumn side="r" groups={rightSkills} />
        </Reveal>

        <div className="about">
          <Reveal className="card">
            <CardTop left="ABOUT" right={<span>THE SHORT VERSION</span>} />
            <p className="big">{about.intro}</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal className="card facts">
            <div className="fact">
              <div className="k">BASED IN</div>
              <div className="v">{site.location}</div>
            </div>
            <div className="fact">
              <div className="k">EDUCATION</div>
              <div className="v">{about.education}</div>
            </div>
            <div className="fact">
              <div className="k">LANGUAGES</div>
              <Chips items={about.languages} dim />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
