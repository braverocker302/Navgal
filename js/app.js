/**
 * NAVGAL Aerospace - Application Entry & Component Initializer
 * Foundation & Design System Orchestration
 */

import { NAVGAL_CONFIG } from './config.js';
import { Navbar } from './components/Navbar.js';
import { Hero } from './components/Hero.js';
import { MissionSection } from './components/MissionSection.js';
import { TechnologySection } from './components/TechnologySection.js';
import { ProjectsSection } from './components/ProjectsSection.js';
import { OrbitalEnvironment } from './components/OrbitalEnvironment.js';
import { FutureMissions } from './components/FutureMissions.js';
import { UpdatesSection } from './components/UpdatesSection.js';
import { ContactSection } from './components/ContactSection.js';
import { BackgroundLayer } from './components/BackgroundLayer.js';
import { Footer } from './components/Footer.js';
import { LoadingScreen } from './components/LoadingScreen.js';

class App {
  constructor() {
    this.config = NAVGAL_CONFIG;
    this.navbar = new Navbar(this.config);
    this.hero = new Hero(this.config);
    this.mission = new MissionSection(this.config);
    this.technology = new TechnologySection(this.config);
    this.projects = new ProjectsSection(this.config);
    this.orbitalEnv = new OrbitalEnvironment(this.config);
    this.futureMissions = new FutureMissions(this.config);
    this.updates = new UpdatesSection(this.config);
    this.contact = new ContactSection(this.config);
    this.background = new BackgroundLayer();
    this.footer = new Footer(this.config);
    this.loadingScreen = new LoadingScreen(this.config);
  }

  mount() {
    // Mount background layer
    const bgContainer = document.getElementById('bg-mount');
    if (bgContainer) bgContainer.innerHTML = this.background.render();

    // Mount loading preloader
    const loaderContainer = document.getElementById('loader-mount');
    if (loaderContainer) loaderContainer.innerHTML = this.loadingScreen.render();

    // Mount Navbar
    const navContainer = document.getElementById('navbar-mount');
    if (navContainer) navContainer.innerHTML = this.navbar.render();

    // Mount Hero
    const heroContainer = document.getElementById('hero-mount');
    if (heroContainer) heroContainer.innerHTML = this.hero.render();

    // Mount Mission Section
    const missionContainer = document.getElementById('mission-mount');
    if (missionContainer) missionContainer.innerHTML = this.mission.render();

    // Mount Technology Section
    const techContainer = document.getElementById('technology-mount');
    if (techContainer) techContainer.innerHTML = this.technology.render();

    // Mount Projects Section
    const projectsContainer = document.getElementById('projects-mount');
    if (projectsContainer) projectsContainer.innerHTML = this.projects.render();

    // Mount Space Sustainability Section
    const sustainabilityContainer = document.getElementById('sustainability-mount');
    if (sustainabilityContainer) sustainabilityContainer.innerHTML = this.orbitalEnv.render();

    // Mount Future Missions Section
    const futureContainer = document.getElementById('future-mount');
    if (futureContainer) futureContainer.innerHTML = this.futureMissions.render();

    // Mount Updates / News Section
    const updatesContainer = document.getElementById('updates-mount');
    if (updatesContainer) updatesContainer.innerHTML = this.updates.render();

    // Mount Contact Section
    const contactContainer = document.getElementById('contact-mount');
    if (contactContainer) contactContainer.innerHTML = this.contact.render();

    // Mount Footer
    const footerContainer = document.getElementById('footer-mount');
    if (footerContainer) footerContainer.innerHTML = this.footer.render();

    // Initialize components
    this.background.init();
    this.navbar.init();
    this.hero.init();
    this.mission.init();
    this.technology.init();
    this.projects.init();
    this.orbitalEnv.init();
    this.futureMissions.init();
    this.updates.init();
    this.contact.init();
    this.footer.init();

    // Initialize IntersectionObserver for scroll reveals
    this.initScrollReveals();

    // Initialize loading sequence
    this.loadingScreen.init(() => {
      // Post-load callback
    });
  }

  initScrollReveals() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) {
      reveals.forEach(el => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    reveals.forEach(el => observer.observe(el));
  }
}

// Bootstrap application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.mount();
});
