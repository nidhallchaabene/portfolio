/** Details used across the whole site. Change them here once. */
export const site = {
  url: "https://www.nidhalchaabene.com",
  name: "Nidhal Chaabene",
  role: "Cybersecurity Engineer & IT System Administrator",
  location: "Tunis, Tunisia",
  timeZone: "Africa/Tunis",
  email: "nidhall.chaabene@gmail.com",
  github: "https://github.com/nidhallchaabene",
  linkedin: "https://www.linkedin.com/in/nidhal-chaabene/",
  resume: "/assets/Nidhal_Chaabene_CV.pdf",
  photo: "/assets/photo-cutout.png",
};

export const navLinks = [
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "CONTACT", href: "#contact" },
];

export type Stat = {
  label: string;
  caption: string;
  /** Numbers count up on screen; text such as "<2h" is shown as it is. */
  value: number | string;
  suffix?: string;
};

export const stats: Stat[] = [
  { label: "INCIDENTS", value: 50, suffix: "+", caption: "handled every week" },
  { label: "MTTR", value: "<2h", caption: "mean time to remediate" },
  { label: "USERS", value: 900, suffix: "+", caption: "across global offices" },
  { label: "DEVICES", value: 1000, suffix: "+", caption: "under Defender policy" },
];

export type TerminalLine = { tone: "info" | "warn" | "ok"; text: string };

/** An illustrative incident, typed out in the hero. */
export const terminalLines: TerminalLine[] = [
  { tone: "info", text: "> sentinel: risky sign-in flagged for a user" },
  { tone: "warn", text: "! defender: suspicious process on endpoint" },
  { tone: "info", text: "> triage: confirmed, true positive" },
  { tone: "info", text: "> contain: device isolated, sessions revoked" },
  { tone: "ok", text: "✓ remediated and documented, under 2h" },
];
