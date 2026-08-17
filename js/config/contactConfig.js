/**
 * NAVGAL Contact Configuration
 * Null-safe contact metadata architecture.
 * Fields set to null are automatically and gracefully hidden in the UI.
 */

export const CONTACT_CONFIG = {
  // Official Contact Channels (Set to real values when verified)
  companyEmail: null,       // e.g. 'contact@navgal.space'
  pressEmail: null,         // e.g. 'press@navgal.space'
  location: null,           // e.g. 'Bengaluru, India'
  operatingHours: '0900 – 1800 IST // MON – FRI',

  // Official Social Channels (Rendered only when non-null)
  socialLinks: {
    linkedin: null,         // e.g. 'https://linkedin.com/company/navgal'
    x: null,                // e.g. 'https://x.com/navgal'
    youtube: null,          // e.g. 'https://youtube.com/@navgal'
    github: null            // e.g. 'https://github.com/navgal'
  },

  // Available Inquiry Categories
  inquiryCategories: [
    { id: 'ENGINEERING', label: 'Engineering' },
    { id: 'RESEARCH', label: 'Research' },
    { id: 'GENERAL', label: 'General' },
    { id: 'MEDIA', label: 'Media' },
    { id: 'OTHER', label: 'Other' }
  ]
};
