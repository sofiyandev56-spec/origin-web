// =========================================================================
// ORIGIN — CENTRALIZED PRODUCTION CONFIGURATION
// Edit values here (or set VITE_* variables in .env) before deploying live.
// Any social link left empty ("") is automatically hidden to prevent dead links.
// =========================================================================

export const SITE_CONFIG = {
  brandName: 'ORIGIN',
  tagline: 'Youth Entrepreneurship & Innovation Network',
  location: 'India · First 90-Day School Pilot',
  documentDate: 'December 2026',

  // Leadership (update with full surname if desired)
  founder: {
    name: import.meta.env.VITE_FOUNDER_NAME || 'Gurkeerat',
    role: 'Founder & CEO',
  },

  // Official Contact Email (recommended: contact@originnetwork.in or active founder inbox)
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'contact@originnetwork.in',

  // Google Sheets Apps Script Web App URL (see GOOGLE_SHEETS_SETUP.md)
  // Paste your deployed https://script.google.com/macros/s/.../exec URL into .env
  sheetsWebhookUrl: import.meta.env.VITE_SHEETS_WEBHOOK_URL || '',

  // Principal Summary 2-Page PDF (generated strictly from Dec 2026 Official Package)
  principalBriefPdfPath: '/docs/ORIGIN_Principal_Summary.pdf',

  // Official Social Links — leave empty ("") until the account is live & active
  // so principals never click a broken 404 profile.
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: import.meta.env.VITE_SOCIAL_LINKEDIN || '',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: import.meta.env.VITE_SOCIAL_INSTAGRAM || '',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: import.meta.env.VITE_SOCIAL_GITHUB || '',
    },
  ],
};
