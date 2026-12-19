/**
 * Central site configuration for BM Officers Academy.
 * Update `siteUrl` once the final production domain is confirmed.
 * Do not store API keys, tokens, or private credentials in this file.
 */
export const SITE_CONFIG = Object.freeze({
  brandName: 'BM Officers Academy',
  legalName: 'BM Officers Academy',
  session: '2027–2028',
  language: 'en-IN',
  themeColor: '#f6f5ee',

  // Leave blank or update when the production domain is confirmed.
  siteUrl: 'https://bmofficersacademy.example',
  ogImagePath: 'assets/images/assembly-leader.webp',

  contact: Object.freeze({
    email: 'bmofficersacademy@gmail.com',
    phoneDisplay: '+91 8679643130',
    phoneHref: 'tel:+918679643130',
    whatsappDisplay: '+91 9458376581',
    whatsappDigits: '919458376581',
    whatsappUrl: 'https://wa.me/919458376581',
  }),

  programs: Object.freeze([
    'NDA',
    'CDS',
    'RMS',
    'Sainik School',
    'Schooling + Defence Coaching',
    'General Enquiry',
  ]),

  // Update only after the academy verifies locations, hours, and handles.
  pendingConfirmation: Object.freeze([
    'Production domain name for canonical URL and sitemap',
    'Exact branch street address(es) and Google Business Profile link',
    'Current batch start dates and fee structure',
    'Official logo mark and founder portrait approval',
    'Public release permissions for photographs and parade video',
  ]),
});
