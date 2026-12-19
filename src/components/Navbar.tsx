"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Icon } from "./Icon";
import { newTab } from "./ui";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={scrolled ? "scrolled" : undefined}>
      <div className="wrap nav-in">
        <a href="#top" className="brand">
          <Icon name="shield" />
          {site.name.toUpperCase()}
        </a>
        <div className="links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="btn btn-primary" href={site.resume} {...newTab}>
          Resume <Icon name="download" className="i" />
        </a>
      </div>
    </nav>
  );
}
