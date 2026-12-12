// =========================================================================
// ORIGIN — CENTRALIZED PRODUCTION CONFIGURATION
// Edit values here (or set VITE_* variables in .env) before deploying live.
// Any social link left empty ("") is automatically hidden to prevent dead links.
// =========================================================================

export const SITE_CONFIG = {
  brandName: 'ORIGIN',
  tagline: 'Youth Entrepreneurship & Innovation Network',
  location: 'India, first 90-day school pilot',
  documentDate: 'December 2026',

  // Leadership (update with full surname if desired)
  founder: {
    name: import.meta.env.VITE_FOUNDER_NAME || 'Gurkeerat',
    role: 'Founder & CEO',
  },

  // Official contact email, given by ORIGIN's CTO (Dec 2026). Override with VITE_CONTACT_EMAIL.
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'contact.originclub@gmail.com',

  // Neon Function URL that stores form submissions in Postgres
  formsUrl:
    import.meta.env.VITE_NEON_FORMS_URL ||
    import.meta.env.VITE_SUPABASE_FORMS_URL ||
    '',

  // Neon Function URL for the Idea Box's "out-of-the-box" AI helper (functions/ideas/)
  ideasAiUrl: import.meta.env.VITE_NEON_IDEAS_URL || '',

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
