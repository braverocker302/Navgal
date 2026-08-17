/**
 * NAVGAL Navbar Component
 * Minimal transparent navbar, scroll blur transition, active section observer, and mobile drawer
 */

export class Navbar {
  constructor(config) {
    this.config = config;
    this.navbarEl = null;
    this.toggleBtn = null;
    this.drawerEl = null;
    this.isOpen = false;
  }

  render() {
    const { company, navbarLinks, sections } = this.config;

    return `
      <header class="navbar" id="main-navbar">
        <div class="container navbar-container">
          <div class="navbar-brand">
            <a href="#hero" class="brand-logotype" aria-label="NAVGAL Home">
              ${company.name}
              <span class="brand-dot beacon-pulse"></span>
            </a>
            <span class="navbar-brand-tag">AEROSPACE</span>
          </div>

          <nav class="navbar-nav" aria-label="Main Navigation">
            ${navbarLinks.map(link => `
              <a href="${link.href}" class="nav-link" data-nav-target="${link.href}">${link.title}</a>
            `).join('')}
          </nav>

          <div class="navbar-actions">
            <a href="#contact" class="btn btn-secondary btn-sm">Connect</a>
            <button class="navbar-toggle" id="navbar-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
              <span class="navbar-toggle-bar"></span>
              <span class="navbar-toggle-bar"></span>
              <span class="navbar-toggle-bar"></span>
            </button>
          </div>
        </div>

        <!-- Mobile Drawer Navigation -->
        <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
          <div class="mobile-nav-list">
            ${sections.map((section, index) => `
              <a href="${section.path}" class="mobile-nav-link" data-mobile-link data-nav-target="${section.path}">
                <span>${section.title}</span>
                <span class="mobile-nav-index">${String(index).padStart(2, '0')}</span>
              </a>
            `).join('')}
          </div>

          <div class="mobile-drawer-footer">
            <div class="mobile-drawer-status">
              <span class="brand-dot"></span>
              <span>SITE TELEMETRY: ${company.status}</span>
            </div>
            <a href="#contact" class="btn btn-primary btn-sm" data-mobile-link>Initialize Contact</a>
          </div>
        </div>
      </header>
    `;
  }

  init() {
    this.navbarEl = document.getElementById('main-navbar');
    this.toggleBtn = document.getElementById('navbar-toggle');
    this.drawerEl = document.getElementById('mobile-drawer');

    if (!this.navbarEl) return;

    // Scroll listener for glass transition
    this.handleScroll = () => {
      if (window.scrollY > 40) {
        this.navbarEl.classList.add('is-scrolled');
      } else {
        this.navbarEl.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', this.handleScroll, { passive: true });
    this.handleScroll(); // Initial check

    // Mobile drawer toggle
    if (this.toggleBtn && this.drawerEl) {
      this.toggleBtn.addEventListener('click', () => this.toggleDrawer());

      // Close drawer on link click
      const mobileLinks = this.drawerEl.querySelectorAll('[data-mobile-link]');
      mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
          if (this.isOpen) this.toggleDrawer(false);
        });
      });

      // Close on escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isOpen) {
          this.toggleDrawer(false);
        }
      });
    }

    // Active Section Intersection Observer
    this.initActiveSectionObserver();
  }

  initActiveSectionObserver() {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const sectionIds = ['hero', 'about', 'technology', 'projects', 'sustainability', 'future', 'updates', 'contact'];
    const sectionElements = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean);

    if (!('IntersectionObserver' in window) || sectionElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const targetHash = `#${id}`;

          navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === targetHash) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    });

    sectionElements.forEach(el => observer.observe(el));
  }

  toggleDrawer(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    this.toggleBtn.classList.toggle('is-active', this.isOpen);
    this.toggleBtn.setAttribute('aria-expanded', String(this.isOpen));
    this.drawerEl.classList.toggle('is-open', this.isOpen);
    this.drawerEl.setAttribute('aria-hidden', String(!this.isOpen));
    document.body.style.overflow = this.isOpen ? 'hidden' : '';
  }
}
