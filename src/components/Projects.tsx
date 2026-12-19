import { projects, repos } from "@/data/projects";
import { site } from "@/data/site";
import { Diagram } from "./Diagram";
import { Icon } from "./Icon";
import { Reveal, RevealLink } from "./Reveal";
import { CardTop, Chips, Counter, newTab, SectionHeading } from "./ui";

export function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHeading
          label="02 / PROJECTS"
          intro="Built in my own lab"
          title="Where I practise attack and defence"
        />

        <div className="projects">
          {projects.map((project, index) => (
            <Reveal key={project.title} className="card proj">
              <CardTop
                left={project.kind}
                right={<Counter index={index} total={projects.length} />}
              />
              <div className="sub">{project.tagline}</div>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <Diagram data={project.diagram} />
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Chips items={project.tags} />
              <a className="btn btn-ghost" href={project.url} {...newTab}>
                View on GitHub →
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="more-head">
          <span>MORE ON GITHUB</span>
          <a href={`${site.github}?tab=repositories`} {...newTab}>
            ALL REPOSITORIES →
          </a>
        </Reveal>
        <div className="more">
          {repos.map((repo) => (
            <RevealLink key={repo.name} className="card mini" href={repo.url} {...newTab}>
              <div className="mini-top">
                <Icon name={repo.icon} />
                <b>{repo.name}</b>
                <span className="arrow">↗</span>
              </div>
              <span className="lang">
                <i style={{ background: repo.languageColor }} />
                {repo.language}
              </span>
              <p>{repo.text}</p>
              <Chips items={repo.tags} />
              <span className="btn btn-ghost">View on GitHub →</span>
            </RevealLink>
          ))}
        </div>
      </div>
    </section>
  );
}
