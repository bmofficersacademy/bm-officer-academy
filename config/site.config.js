/**
 * Central runtime site configuration for BM Officers Academy.
 * Mirrors verified values in `data/academy.json`.
 * Update `siteUrl` once the final production domain is confirmed.
 * Do not store API keys, tokens, or private credentials in this file.
 */
export const SITE_CONFIG = Object.freeze({
  brandName: 'BM Officers Academy',
  legalName: 'BM Officers Academy',
  session: '2027–2028',
  language: 'en-IN',
  themeColor: '#f6f5ee',

  // Update when the final production domain is confirmed.
  siteUrl: 'https://bmofficersacademy.example',
  ogImagePath: '/assets/images/assembly-leader.webp',

  contact: Object.freeze({
    email: 'bmofficersacademy@gmail.com',
    phoneDisplay: '+91 8679643130',
    phoneHref: 'tel:+918679643130',
    whatsappDisplay: '+91 9458376581',
    whatsappDigits: '919458376581',
    whatsappUrl: 'https://wa.me/919458376581',
  }),

  // Optional future server-side form endpoint (e.g. Formspree or serverless API route).
  // Keep `null` to use the verified WhatsApp draft handoff. Never commit secrets here.
  enquiryEndpoint: null,

  programs: Object.freeze([
    'NDA',
    'CDS',
    'RMS',
    'Sainik School',
    'Schooling + Defence Coaching',
    'General Enquiry',
  ]),
});
