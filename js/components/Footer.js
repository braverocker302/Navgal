/**
 * NAVGAL Footer Component
 * Final identity frame, multi-column directory, live site UTC clock, and legal architecture.
 */

import { NAVGAL_CONFIG } from '../config.js';
import { CONTACT_CONFIG } from '../config/contactConfig.js';

export class Footer {
  constructor(config = NAVGAL_CONFIG) {
    this.config = config;
    this.contactConfig = CONTACT_CONFIG;
    this.clockInterval = null;
  }

  render() {
    const { company, footerDirectory } = this.config;
    const currentYear = new Date().getFullYear();

    // Check for any active non-null social channels
    const activeSocials = Object.entries(this.contactConfig.socialLinks || {})
      .filter(([_, url]) => Boolean(url))
      .map(([platform, url]) => ({
        label: platform.charAt(0).toUpperCase() + platform.slice(1),
        href: url,
        isExternal: true
      }));

    const connectLinks = [
      ...(footerDirectory.connect || []),
      ...activeSocials
    ];

    return `
      <footer class="main-footer" id="main-footer" role="contentinfo" aria-label="NAVGAL Global Footer">
        <!-- Deep Space Atmospheric Horizon Overlay -->
        <div class="footer-backdrop-horizon" aria-hidden="true"></div>

        <div class="container">
          
          <!-- Upper Brand Identity Row -->
          <div class="footer-identity-row reveal-on-scroll">
            <a href="#hero" class="footer-brand-title" aria-label="NAVGAL Home">
              ${company.name}
              <span class="brand-dot beacon-pulse"></span>
            </a>
            <p class="footer-statement">
              ${company.statement || 'ENGINEERING THE PATHWAY FROM EARTH TO DEEP SPACE ARCHITECTURE.'}
            </p>
          </div>

          <!-- Multi-Column Directory Grid (One Source of Truth) -->
          <div class="footer-directory-grid">
            
            <!-- Column 1: Explore -->
            <div class="footer-directory-col reveal-on-scroll delay-100">
              <h3 class="directory-heading">Explore</h3>
              <ul class="directory-list">
                ${(footerDirectory.explore || []).map(link => `
                  <li>
                    <a href="${link.href}" class="directory-link">
                      ${link.label}
                    </a>
                  </li>
                `).join('')}
              </ul>
            </div>

            <!-- Column 2: Development -->
            <div class="footer-directory-col reveal-on-scroll delay-200">
              <h3 class="directory-heading">Development</h3>
              <ul class="directory-list">
                ${(footerDirectory.development || []).map(link => `
                  <li>
                    <a href="${link.href}" class="directory-link">
                      ${link.label}
                    </a>
                  </li>
                `).join('')}
              </ul>
            </div>

            <!-- Column 3: Connect -->
            <div class="footer-directory-col reveal-on-scroll delay-300">
              <h3 class="directory-heading">Connect</h3>
              <ul class="directory-list">
                ${connectLinks.map(link => `
                  <li>
                    <a href="${link.href}" class="directory-link" ${link.isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                      ${link.label}
                    </a>
                  </li>
                `).join('')}
              </ul>
            </div>

          </div>

          <!-- Live Telemetry & Site Status Bar -->
          <div class="footer-telemetry-bar reveal-on-scroll">
            <div class="footer-status-indicator">
              <span class="status-dot"></span>
              <span>${company.status || 'SITE SYSTEM // NOMINAL'}</span>
            </div>

            <div class="footer-clock-display" aria-label="Current Universal Time Coordinated">
              <span>SITE UTC // </span>
              <span id="footer-utc-clock">00:00:00 UTC</span>
            </div>
          </div>

          <!-- Bottom Legal & Copyright Row -->
          <div class="footer-bottom-row">
            <span class="footer-legal-notice">
              © ${currentYear} ${company.name} AEROSPACE. ALL RIGHTS RESERVED.
            </span>

            <div class="footer-legal-tags">
              <span>DEVELOPMENT ARCHITECTURE</span>
              <span>//</span>
              <span>STANDBY MODE</span>
            </div>
          </div>

        </div>
      </footer>
    `;
  }

  init() {
    this.initClock();
  }

  initClock() {
    const clockEl = document.getElementById('footer-utc-clock');
    if (!clockEl) return;

    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getUTCHours()).padStart(2, '0');
      const minutes = String(now.getUTCMinutes()).padStart(2, '0');
      const seconds = String(now.getUTCSeconds()).padStart(2, '0');
      clockEl.textContent = `${hours}:${minutes}:${seconds} UTC`;
    };

    updateTime();
    if (this.clockInterval) clearInterval(this.clockInterval);
    this.clockInterval = setInterval(updateTime, 1000);
  }
}
