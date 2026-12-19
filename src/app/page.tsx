import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Stats } from "@/components/Stats";
import { site } from "@/data/site";

/** Rebuild the page at most once a day, so the career line and the year stay current. */
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <div className="wrap">
          <Hero />
          <Stats />
        </div>
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <span>{`© ${new Date().getFullYear()} ${site.name.toUpperCase()}`}</span>
          <span>DETECT · CONTAIN · REMEDIATE</span>
        </div>
      </footer>
    </>
  );
}
