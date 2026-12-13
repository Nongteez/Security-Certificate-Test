// Reuse the existing Easy cohort browser checks for Domain 4.
process.env.QA_DOMAIN='4';
await import('./verify-domain1-easy30-browser.mjs');
