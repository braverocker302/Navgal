/**
 * NAVGAL Website Configuration & Navigation Architecture
 * Unified Single Source of Truth for Navbar, Footer, and Section Anchors
 */

export const NAVGAL_CONFIG = {
  company: {
    name: 'NAVGAL',
    tagline: 'Pioneering Next-Generation Orbital Architecture',
    statement: 'ENGINEERING THE PATHWAY FROM EARTH TO DEEP SPACE ARCHITECTURE.',
    status: 'SITE SYSTEM // NOMINAL',
    year: new Date().getFullYear(),
  },

  // Active Implemented Sections Roadmap
  sections: [
    { id: 'hero', title: 'Home', kicker: '00 // LAUNCHPAD', path: '#hero' },
    { id: 'about', title: 'Mission', kicker: '01 // ORIGIN & VISION', path: '#about' },
    { id: 'technology', title: 'Technology', kicker: '02 // ENGINEERING SYSTEMS', path: '#technology' },
    { id: 'projects', title: 'Programs', kicker: '03 // PROGRAMS', path: '#projects' },
    { id: 'sustainability', title: 'Orbital Environment', kicker: '04 // ORBITAL ENVIRONMENT', path: '#sustainability' },
    { id: 'future', title: 'Future Missions', kicker: '05 // FUTURE MISSIONS', path: '#future' },
    { id: 'updates', title: 'Updates', kicker: '06 // UPDATES', path: '#updates' },
    { id: 'contact', title: 'Contact', kicker: '07 // CONNECT', path: '#contact' },
  ],

  // Navbar Primary Display Navigation
  navbarLinks: [
    { title: 'Mission', href: '#about', id: 'about' },
    { title: 'Technology', href: '#technology', id: 'technology' },
    { title: 'Programs', href: '#projects', id: 'projects' },
    { title: 'Sustainability', href: '#sustainability', id: 'sustainability' },
    { title: 'Future', href: '#future', id: 'future' },
    { title: 'Updates', href: '#updates', id: 'updates' },
    { title: 'Contact', href: '#contact', id: 'contact' },
  ],

  // Footer Directory Columns (One Source of Truth)
  footerDirectory: {
    explore: [
      { label: 'Company Mission', href: '#about' },
      { label: 'Engineering Systems', href: '#technology' },
      { label: 'Development Programs', href: '#projects' },
      { label: 'Orbital Environment', href: '#sustainability' },
      { label: 'Future Missions', href: '#future' },
    ],
    development: [
      { label: 'NAV-1 Flight Program', href: '#projects' },
      { label: 'Modular Flight Computer', href: '#projects' },
      { label: 'Space Sustainability Initiative', href: '#sustainability' },
      { label: 'Engineering Dispatches', href: '#updates' },
    ],
    connect: [
      { label: 'Direct Inquiry', href: '#contact' },
      { label: 'Technical Collaboration', href: '#contact' },
      { label: 'Research Dialogue', href: '#contact' },
      { label: 'Media Contacts', href: '#contact' },
    ]
  },

  // Media Asset Configuration
  media: {
    heroVideoPath: 'assets/videos/navgal-hero.mp4',
    heroPosterPath: '',
  }
};
