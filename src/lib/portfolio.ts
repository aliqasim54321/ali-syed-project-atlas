import { Bot, Crosshair, Fingerprint, ShieldCheck } from 'lucide-react';

export const profile = {
  name: 'Ali Qasim Khundmiri Syed',
  email: 'aliqasimkhundmirisyed@gmail.com',
  github: 'https://github.com/aliqasim54321',
  linkedin: 'https://www.linkedin.com/in/aliqasimcyber/',
};

export const aboutParagraphs = [
  'Cyber Security Analyst with 3 years of hands-on experience in SOC operations, SIEM monitoring, incident response, threat detection, vulnerability management, and enterprise network security.',
  'Proficient in Microsoft Sentinel, Splunk, IBM QRadar, Microsoft Defender for Endpoint & XDR, and CrowdStrike Falcon, with expertise in KQL, SPL, MITRE ATT&CK, IOC analysis, and SIEM detection tuning. Experienced in vulnerability assessments using Nessus, Qualys, and Tenable, including CVE/CVSS-based risk prioritization, remediation tracking, and security control validation.',
  'Skilled in TCP/IP, DNS, firewalls, IDS/IPS, Wireshark, AWS GuardDuty, CloudTrail, Security Hub, and Microsoft Defender for Cloud. Knowledgeable in IAM and GRC, including Microsoft Entra ID, Active Directory, MFA, RBAC, Conditional Access, NIST CSF, ISO 27001, SOC 2, PCI DSS, and CIS Controls.',
  'Proficient in Python, PowerShell, Bash, and Azure Logic Apps for security automation and reporting. Contributed to a reported 40% improvement in operational efficiency and 30% reduction in identified vulnerabilities through security process improvements, automation, and remediation activities.',
  'Strong analytical, problem-solving, stakeholder communication, incident reporting, prioritization, and cross-functional collaboration skills.',
];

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
