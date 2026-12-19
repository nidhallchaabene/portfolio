export type Duty = {
  area: string;
  tagline: string;
  title: string;
  text: string;
  tags?: string[];
  dimTags?: boolean;
  kpis?: { value: string; label: string }[];
};

export const currentRole = {
  title: "Cybersecurity Engineer & IT System Administrator · Medius",
  meta: "Jun 2026 – Present · Tunis, Tunisia (Hybrid)",
};

export const duties: Duty[] = [
  {
    area: "SOC",
    tagline: "Watch, triage, respond",
    title: "Incident response, end to end",
    text: "I monitor and investigate alerts in Microsoft Defender and Sentinel and handle 50+ incidents a week across the Microsoft security stack. With admin access too, I fix affected systems myself.",
    kpis: [
      { value: "50+", label: "incidents / week" },
      { value: "<2h", label: "MTTR" },
      { value: "0", label: "handoffs" },
    ],
  },
  {
    area: "ENDPOINT",
    tagline: "Protect without slowing people down",
    title: "Defender policies through Intune",
    text: "I tune Microsoft Defender policies in Intune across 1,000+ managed devices, including attack surface reduction rules and developer exceptions, balancing protection against developer productivity.",
    tags: ["Defender for Endpoint", "Intune", "ASR rules", "Dev exceptions"],
  },
  {
    area: "AUTOMATION",
    tagline: "Do it once, then script it",
    title: "Playbooks and automated response",
    text: "I write the incident response playbooks that standardize triage, containment and remediation, and automate detection, alerting and remediation workflows with PowerShell and Power Automate.",
    tags: ["IR playbooks", "PowerShell", "Power Automate", "KQL"],
  },
  {
    area: "INFRASTRUCTURE",
    tagline: "Keep 900+ people running",
    title: "Microsoft 365 and Azure",
    text: "I administer Exchange Online, SharePoint, Teams, Entra ID, Intune and Azure infrastructure for global offices, and handle support and incident tickets in Jira, the device lifecycle and documentation.",
    tags: ["Exchange Online", "SharePoint", "Teams", "Entra ID", "Azure", "Jira"],
    dimTags: true,
  },
];

export const incidentSteps = [
  { name: "Detect", detail: "Sentinel & Defender alerts", highlight: true },
  { name: "Triage", detail: "true or false positive" },
  { name: "Investigate", detail: "KQL, device timeline" },
  { name: "Contain", detail: "isolate, revoke, block" },
  { name: "Remediate", detail: "fix it on the system", highlight: true },
  { name: "Document", detail: "playbook & ticket" },
];

/** The career line. Dates are "year-month"; the bars are sized from them. */
export const career = {
  firstYear: 2024,
  previous: { name: "5CA", detail: "IT Support Specialist", start: "2024-07", end: "2026-06" },
  current: { name: "Medius", detail: "Cybersecurity Engineer & Sysadmin", start: "2026-06" },
  study: { name: "ESPRIT", detail: "grad. Feb 2025", end: "2025-02" },
  /** 2 = a month in the current role is drawn twice as wide as an earlier month. */
  currentWeight: 2,
  summary:
    "Career timeline: IT Support Specialist at 5CA from July 2024 to June 2026; Cybersecurity Engineer and IT System Administrator at Medius since June 2026; software engineering degree from ESPRIT, graduated February 2025.",
};

export const previousRole = {
  period: "JUL 2024 – JUN 2026 · REMOTE",
  title: "IT Support Specialist · 5CA",
  points: [
    "Administered Azure Virtual Desktop and Microsoft 365: user access, RBAC assignments and MFA enforcement through Entra ID in a cloud-first company.",
    "Wrote PowerShell scripts that automate user provisioning, license assignment and access reviews, making them more consistent and cutting manual work.",
    "Monitored Azure Activity Logs and Entra ID Protection alerts for anomalous sign-ins and unauthorized access, and escalated confirmed threats.",
    "Handled security tickets such as phishing reports and account anomalies: first triage, documented findings and contributions to internal runbooks.",
  ],
  tags: ["Azure Virtual Desktop", "Entra ID", "RBAC · MFA", "PowerShell", "Entra ID Protection"],
};
