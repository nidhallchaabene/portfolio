import type { IconName } from "@/components/Icon";

export type DiagramNode = {
  name: string;
  detail: string;
  tone?: "red" | "hl" | "ok";
};

export type DiagramData = {
  label: string;
  /** Boxes joined by arrows. */
  flow: DiagramNode[];
  /** Optional second row of boxes, without arrows. */
  results?: DiagramNode[];
  footer: { label: string; value: string };
};

export type Project = {
  kind: string;
  tagline: string;
  title: string;
  text: string;
  diagram: DiagramData;
  points: string[];
  tags: string[];
  url: string;
};

export const projects: Project[] = [
  {
    kind: "CLOUD LAB",
    tagline: "Let attackers in, on purpose",
    title: "SOC and honeynet in Azure",
    text: "Deliberately exposed Azure VMs took live attack traffic for 72 hours while their logs fed Microsoft Sentinel.",
    diagram: {
      label: "LIVE TRAFFIC → DETECTION",
      flow: [
        { name: "Internet", detail: "live attackers", tone: "red" },
        { name: "Honeynet", detail: "exposed VMs" },
        { name: "Log Analytics", detail: "workspace" },
        { name: "Sentinel", detail: "custom rules", tone: "hl" },
      ],
      footer: { label: "EXPOSURE WINDOW", value: "72 hours live" },
    },
    points: [
      "Logs ingested through Log Analytics into Sentinel.",
      "Custom detection rules written for the attacks seen.",
      "Attacker TTPs documented over the 72 hours.",
    ],
    tags: ["Azure VMs", "Sentinel", "Log Analytics", "KQL"],
    url: "https://github.com/nidhallchaabene/Sentinel-Lab",
  },
  {
    kind: "ON-PREM LAB",
    tagline: "Onboarding, scripted",
    title: "Active Directory with automated user provisioning",
    text: "An on-premises Active Directory built from scratch, simulating how a real company brings in new staff.",
    diagram: {
      label: "ONBOARDING PIPELINE",
      flow: [
        { name: "users.csv", detail: "new hires" },
        { name: "PowerShell", detail: "bulk create", tone: "hl" },
        { name: "AD DS", detail: "domain" },
      ],
      results: [
        { name: "OUs", detail: "structure", tone: "ok" },
        { name: "Groups", detail: "access", tone: "ok" },
        { name: "GPOs", detail: "enforced", tone: "ok" },
      ],
      footer: { label: "SIMULATES", value: "real enterprise onboarding" },
    },
    points: [
      "Bulk user creation scripted in PowerShell.",
      "OU structure built to mirror a company.",
      "Group Policy enforced on users and machines.",
    ],
    tags: ["Windows Server", "Active Directory", "PowerShell", "GPO"],
    url: "https://github.com/nidhallchaabene/ActiveDirectoryLab",
  },
];

export type Repo = {
  name: string;
  icon: IconName;
  language: string;
  languageColor: string;
  text: string;
  tags: string[];
  url: string;
};

export const repos: Repo[] = [
  {
    name: "File-Integrity-Monitor",
    icon: "fileCheck",
    language: "PowerShell",
    languageColor: "#5391fe",
    text: "Records a baseline of file hashes for a folder, then watches it and reports new, changed and deleted files in real time.",
    tags: ["PowerShell", "SHA-512 hashing", "FIM"],
    url: "https://github.com/nidhallchaabene/File-Integrity-Monitor",
  },
  {
    name: "DevSecOps",
    icon: "pipeline",
    language: "Java · Jenkins",
    languageColor: "#b07219",
    text: "A CI/CD pipeline for a Java app with security checks built in: code analysis, dependency scanning, then build and deploy.",
    tags: ["Jenkins", "SonarQube", "OWASP Dependency-Check", "Docker", "Ansible"],
    url: "https://github.com/nidhallchaabene/DevSecOps",
  },
];
