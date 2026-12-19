import type { IconName } from "@/components/Icon";

export type SkillGroup = {
  title: string;
  icon: IconName;
  skills: string[];
  dim?: boolean;
};

/** Shown to the left of the shield. */
export const leftSkills: SkillGroup[] = [
  {
    title: "SOC & incident response",
    icon: "target",
    skills: [
      "Sentinel", "Defender", "KQL", "SIEM", "Wazuh", "IR playbooks",
      "Shuffle", "TheHive", "MISP", "Cortex", "Nmap", "Nessus",
    ],
  },
  {
    title: "Endpoint & Microsoft 365",
    icon: "monitor",
    skills: ["Intune", "Defender policies", "ASR", "Exchange Online", "SharePoint", "Teams"],
  },
  {
    title: "Cloud & identity",
    icon: "user",
    skills: ["Azure", "AVD", "Entra ID", "RBAC", "NSGs", "Log Analytics"],
  },
];

/** Shown to the right of the shield. */
export const rightSkills: SkillGroup[] = [
  {
    title: "Network & infrastructure",
    icon: "server",
    skills: ["FortiGate", "OPNsense", "pfSense", "IPFire", "ACLs", "VNets", "EVE-NG"],
  },
  {
    title: "Scripting & automation",
    icon: "code",
    skills: ["PowerShell", "Power Automate", "Python", "REST APIs", "n8n", "Git", "C#"],
  },
  {
    title: "IT operations & tooling",
    icon: "list",
    skills: [
      "Active Directory", "Jira", "File integrity monitoring",
      "Device lifecycle", "On/offboarding", "Kali Linux",
    ],
    dim: true,
  },
];

export const about = {
  intro: "I sit between security and infrastructure, which lets me go from detection to remediation myself.",
  paragraphs: [
    "Day to day I work in a SOC on the Microsoft security stack, while also running Microsoft 365 and Azure for 900+ users. Before that I spent two years in IT support at 5CA, where I started taking on security tickets and automating access management with PowerShell.",
    "I'm now growing into a dedicated cybersecurity role in security operations. Outside work I build labs to practise detection and study attacker behaviour.",
  ],
  education:
    "Software Engineering Degree, Network Infrastructure & Data Security · ESPRIT School of Engineering · Feb 2025",
  languages: ["Arabic · native", "English · C1 (IELTS 7.5)", "French · C1"],
};
