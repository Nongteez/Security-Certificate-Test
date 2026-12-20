import { defsA } from './domain5-vocabulary300-defs-a.mjs';
import { defsB } from './domain5-vocabulary300-defs-b.mjs';

export const definitions = { ...defsA, ...defsB };

export const acronyms = {
  V037: ['AES', 'Advanced Encryption Standard'],
  V038: ['RSA', 'Rivest-Shamir-Adleman'],
  V039: ['ECC', 'Elliptic Curve Cryptography'],
  V042: ['SHA-256', 'Secure Hash Algorithm 256-bit'],
  V043: ['SHA-512', 'Secure Hash Algorithm 512-bit'],
  V046: ['HMAC', 'Hash-based Message Authentication Code'],
  V066: ['SOC', 'Security Operations Center'],
  V094: ['IOA', 'Indicator of Attack'],
  V095: ['TTPs', 'Tactics, Techniques, and Procedures'],
  V151: ['EOL', 'End of Life'],
  V193: ['CVE', 'Common Vulnerabilities and Exposures'],
  V194: ['CVSS', 'Common Vulnerability Scoring System'],
  V205: ['STRIDE', 'Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege'],
  V213: ['XSS', 'Cross-Site Scripting'],
  V220: ['BEC', 'Business Email Compromise'],
};

export const scenarioVocabularyIds = new Set([
  'V053', 'V055', 'V071', 'V072', 'V073', 'V087', 'V088', 'V089', 'V090',
  'V105', 'V119', 'V120', 'V121', 'V131', 'V133', 'V134', 'V135', 'V136',
  'V146', 'V147', 'V148', 'V149', 'V150', 'V163', 'V167', 'V168', 'V169',
]);
