import { describe, expect, it } from 'vitest';
import { prepareMessage, profile } from '@/lib/portfolio';

describe('Portfolio contact', () => {
  it('addresses drafts to the email supplied by the owner', () => {
    expect(profile.email).toBe('aliqasimkhundmirisyed@gmail.com');
  });
  it('includes each visitor field in a readable draft without losing message lines', () => {
    expect(prepareMessage({ name: ' Jane Smith ', email: ' jane@example.com ', subject: ' Opportunity ', message: ' Hello Ali,\nLet’s connect. ' })).toBe('Name: Jane Smith\nEmail: jane@example.com\nSubject: Opportunity\n\nHello Ali,\nLet’s connect.');
  });
});