import { Bot, Crosshair, Fingerprint, ShieldCheck } from 'lucide-react';

export const profile = {
  name: 'Ali Qasim Khundmiri Syed',
  email: 'aliqasimkhundmirisyed@gmail.com',
  github: 'https://github.com/aliqasim54321',
  linkedin: 'https://www.linkedin.com/in/aliqasim54321/',
};

export type Project = {
  icon: typeof Bot;
  category: string;
  title: string;
  description: string;
  tags: string[];
  details: string[];
  repo?: string;
};

export const projects: Project[] = [
  { icon: Bot, category: 'SECURITY AUTOMATION', title: 'AI-Assisted SOC Agent', description: 'An AI-assisted threat-hunting and endpoint remediation workflow with analyst approval built in.', tags: ['Python', 'KQL', 'MDE API', 'MITRE ATT&CK'], repo: 'https://github.com/aliqasim54321/Agentic-Ai-Soc-Agent', details: ['Converts natural-language questions into KQL hunting queries.', 'Maps findings to MITRE ATT&CK, extracts IOCs and assigns confidence scores.', 'Isolates endpoints through the Microsoft Defender for Endpoint API only after analyst approval.'] },
  { icon: ShieldCheck, category: 'VULNERABILITY MANAGEMENT', title: 'Azure Vulnerability Management & Remediation', description: 'Authenticated and unauthenticated assessments across Windows and Linux assets in an Azure lab.', tags: ['Azure', 'Tenable.io', 'Nessus', 'CVE/CVSS'], repo: 'https://github.com/aliqasim54321/Linux-auth-unauth-scan', details: ['Built an Azure-based lab of Windows and Linux assets.', 'Ran authenticated and unauthenticated Tenable.io / Nessus scans.', 'Validated remediation: critical vulnerabilities reduced by 100%, high by 90% and medium by 76%.'] },
  { icon: Crosshair, category: 'THREAT HUNTING', title: 'Endpoint Threat Hunting – Azuki & Slflare', description: 'Attack analysis using Microsoft Defender Advanced Hunting and KQL across endpoint telemetry.', tags: ['Defender XDR', 'KQL', 'MITRE ATT&CK'], repo: 'https://github.com/aliqasim54321/threat-Hunt---2-entry-point-Azuki-', details: ['Correlated logon, process, network and registry telemetry.', 'Traced persistence, discovery, command-and-control and exfiltration activity.', 'Identified log-clearing activity and documented the attack chain.'] },
  { icon: Fingerprint, category: 'CLOUD & IDENTITY SECURITY', title: 'Azure Cloud Security Posture & Identity Controls', description: 'Identity governance in Entra ID: enterprise application assignments, access reviews and a protected leaver offboarding workflow.', tags: ['Entra ID', 'Azure RBAC / PIM', 'Access Reviews', 'PowerShell'], repo: 'https://github.com/aliqasim54321/Entra-ID-Enterprise-Apps-Access-Reviews-Offboarding', details: ['Assigned enterprise applications through service principals and app roles.', 'Ran group and application access reviews to recertify who keeps access.', 'Automated leaver offboarding: disable accounts, revoke sessions, remove enterprise app, group, RBAC/PIM and license assignments, then verify and delete.'] },
];

export function prepareMessage(input: { name: string; email: string; subject: string; message: string }) {
  return `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\nSubject: ${input.subject.trim()}\n\n${input.message.trim()}`;
}
