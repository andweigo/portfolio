/**
 * Production configuration for weigodev portfolio.
 * Fill in FORM_ENDPOINT (or WEB3FORMS_ACCESS_KEY) to enable direct brief submissions
 * without relying on the visitor's local email client.
 */
export const SITE_CONFIG = {
  // 1. Direct form submission (choose ONE option below):
  // Option A — Formspree / custom webhook URL (e.g. 'https://formspree.io/f/xxxxxxxx')
  FORM_ENDPOINT: '',
  // Option B — Web3Forms public access key from https://web3forms.com (free, zero backend)
  WEB3FORMS_ACCESS_KEY: '',

  // 2. Contact details used for copy buttons and mailto fallback:
  CONTACT_EMAIL: 'obligarandrei60@gmail.com',
  CONTACT_PHONE_COPY: '+63 9319 588 511',

  // 3. GitHub API cache duration (6 hours in ms) to avoid 60 req/hr unauthenticated rate limits:
  GITHUB_CACHE_TTL_MS: 6 * 60 * 60 * 1000,
};
