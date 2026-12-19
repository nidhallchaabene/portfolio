import { site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { LocalClock } from "./LocalClock";
import { Reveal } from "./Reveal";
import { newTab } from "./ui";

export function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <Reveal className="contact-box">
          <div className="sec-label">04 / CONTACT</div>
          <div className="h-light" style={{ marginTop: 14 }}>
            Ready when you are
          </div>
          <h2>Let&apos;s talk</h2>
          <p>Email is the quickest way to reach me. The form below works too.</p>
          <div className="email-pill">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmail email={site.email} />
          </div>
          <div className="socials">
            <a className="btn btn-ghost" href={site.github} {...newTab}>
              GitHub
            </a>
            <a className="btn btn-ghost" href={site.linkedin} {...newTab}>
              LinkedIn
            </a>
            <a className="btn btn-ghost" href={site.resume} {...newTab}>
              Resume
            </a>
          </div>
          <div className="where">
            <b>{site.location}</b> · <LocalClock timeZone={site.timeZone} /> local time (UTC+1)
          </div>
          <ContactForm email={site.email} />
        </Reveal>
      </div>
    </section>
  );
}
