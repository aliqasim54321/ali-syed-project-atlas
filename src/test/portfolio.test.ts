import { describe, expect, it } from 'vitest';
import { aboutParagraphs, prepareMessage, profile, projects } from '@/lib/portfolio';

describe('Portfolio contact', () => {
  it('addresses drafts to the email supplied by the owner', () => {
    expect(profile.email).toBe('aliqasimkhundmirisyed@gmail.com');
  });
  it('includes each visitor field in a readable draft without losing message lines', () => {
    expect(prepareMessage({ name: ' Jane Smith ', email: ' jane@example.com ', subject: ' Opportunity ', message: ' Hello Ali,\nLet’s connect. ' })).toBe('Name: Jane Smith\nEmail: jane@example.com\nSubject: Opportunity\n\nHello Ali,\nLet’s connect.');
  });
});

describe('Project repositories', () => {
  it('links the AI-Assisted SOC Agent to its published repository', () => {
    expect(projects.find(p => p.title === 'AI-Assisted SOC Agent')?.repo).toBe('https://github.com/aliqasim54321/Agentic-Ai-Soc-Agent');
  });
  it('links the threat hunting project to its published repository', () => {
    expect(projects.find(p => p.title === 'Endpoint Threat Hunting – Azuki & Slflare')?.repo).toBe('https://github.com/aliqasim54321/threat-Hunt---2-entry-point-Azuki-');
  });
  it('links the vulnerability management project to its published repository', () => {
    expect(projects.find(p => p.title === 'Azure Vulnerability Management & Remediation')?.repo).toBe('https://github.com/aliqasim54321/Linux-auth-unauth-scan');
  });
  it('links the identity governance project to its published repository', () => {
    expect(projects.find(p => p.title === 'Azure Cloud Security Posture & Identity Controls')?.repo).toBe('https://github.com/aliqasim54321/Entra-ID-Enterprise-Apps-Access-Reviews-Offboarding');
  });
  it('publishes a repository for every listed project', () => {
    expect(projects.filter(p => p.repo?.startsWith('https://github.com/aliqasim54321/')).length).toBe(4);
  });
});

describe('About section copy', () => {
  it('states the owner-supplied experience and results', () => {
    const copy = aboutParagraphs.join(' ');
    expect(copy).toContain('3 years of hands-on experience');
    expect(copy).toContain('40% improvement in operational efficiency');
    expect(copy).toContain('30% reduction in identified vulnerabilities');
    expect(copy).toContain('Microsoft Sentinel, Splunk, IBM QRadar');
    expect(copy).toContain('NIST CSF, ISO 27001, SOC 2, PCI DSS');
  });
  it('keeps every paragraph non-empty', () => {
    expect(aboutParagraphs.every(p => p.trim().length > 0)).toBe(true);
  });
});
