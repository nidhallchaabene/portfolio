import Image from "next/image";
import { site } from "@/data/site";
import { Icon } from "./Icon";
import { Terminal } from "./Terminal";
import { newTab } from "./ui";

export function Hero() {
  return (
    <header className="hero">
      <div>
        <span className="pill">SOC · Incident response · Microsoft security</span>
        <div className="h-light">From first alert to fixed machine</div>
        <h1>
          <span>{site.name}</span>
        </h1>
        <div className="role">{`// ${site.role}`}</div>
        <p className="lead">
          I work in a SOC on Microsoft Defender and Sentinel. I hold both the security and the admin
          access, so I take an incident all the way from detection to remediation myself, with no
          handoff to another team.
        </p>
        <div className="cta">
          <a className="btn btn-primary" href="#experience">
            See my work <Icon name="arrow" className="i" />
          </a>
          <a className="btn btn-ghost" href="#contact">
            Get in touch
          </a>
          <a className="icon-btn" href={site.github} aria-label="GitHub" {...newTab}>
            <Icon name="github" className="i" />
          </a>
          <a className="icon-btn" href={site.linkedin} aria-label="LinkedIn" {...newTab}>
            <Icon name="linkedin" className="i" />
          </a>
        </div>
        <Terminal />
      </div>

      <div className="stage">
        <div className="glow" />
        <div className="ring r2" />
        <div className="ring r1" />
        <div className="portrait cutout">
          <Image
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            width={450}
            height={600}
            loading="eager"
          />
        </div>
        <div className="pedestal">
          <div className="top" />
          <div className="edge" />
        </div>
        <div className="float f1">
          <div className="k">
            <span className="now-dot" />
            NOW
          </div>
          <strong>
            Cybersecurity Engineer
            <br />&amp; IT Sysadmin
          </strong>
          <small>Medius · {site.location}</small>
        </div>
        <div className="float f2">
          <div className="k">MTTR</div>
          <strong>&lt; 2 hours</strong>
          <small>alert → remediation</small>
        </div>
      </div>
    </header>
  );
}
