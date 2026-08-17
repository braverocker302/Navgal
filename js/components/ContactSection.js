/**
 * NAVGAL ContactSection Component
 * Two-column layout orchestrating company inquiry narrative, signal trace vector,
 * and the ContactForm component.
 */

import { CONTACT_CONFIG } from '../config/contactConfig.js';
import { ContactForm } from './ContactForm.js';

export class ContactSection {
  constructor(config = CONTACT_CONFIG) {
    this.config = config;
    this.contactForm = new ContactForm(this.config);
  }

  render() {
    // Check if any direct contact information is provided
    const hasEmail = Boolean(this.config.companyEmail);
    const hasLocation = Boolean(this.config.location);
    const hasHours = Boolean(this.config.operatingHours);

    const channelsHtml = (hasEmail || hasLocation || hasHours) ? `
      <div class="contact-channels-box reveal-on-scroll delay-100">
        ${hasLocation ? `
          <div class="channel-entry">
            <span class="channel-label">Location</span>
            <span class="channel-value">${this.config.location}</span>
          </div>
        ` : ''}

        ${hasEmail ? `
          <div class="channel-entry">
            <span class="channel-label">Direct Transmission</span>
            <span class="channel-value"><a href="mailto:${this.config.companyEmail}">${this.config.companyEmail}</a></span>
          </div>
        ` : ''}

        ${hasHours ? `
          <div class="channel-entry">
            <span class="channel-label">Operating Schedule</span>
            <span class="channel-value">${this.config.operatingHours}</span>
          </div>
        ` : ''}
      </div>
    ` : '';

    return `
      <section class="section section-contact" id="contact" aria-labelledby="contact-heading">
        <!-- Subtle Ambient Section Glow -->
        <div class="contact-backdrop-glow" aria-hidden="true"></div>

        <div class="container">
          <div class="contact-grid">
            
            <!-- Left Column: Information & Ground-to-Telemetry Visual -->
            <div class="contact-info-col">
              <div class="contact-kicker reveal-on-scroll">
                <span class="brand-dot beacon-pulse"></span>
                <span>07 // CONNECT</span>
              </div>

              <h2 class="contact-headline reveal-on-scroll delay-100" id="contact-heading">
                Start a Conversation With NAVGAL
              </h2>

              <p class="contact-intro reveal-on-scroll delay-200">
                NAVGAL welcomes dialogues with aerospace researchers, propulsion engineers, institutional collaborators, and media partners. Reach out to discuss collaborative opportunities, technology inquiries, or company operations.
              </p>

              <!-- Channels Box (Null-Safe) -->
              ${channelsHtml}

              <!-- Ground-to-Telemetry Signal Visualization -->
              <div class="signal-link-frame reveal-on-scroll delay-300">
                <div class="visual-corner-tag tag-top-left">COMMS // UPLINK</div>
                <svg class="signal-link-svg" viewBox="0 0 400 60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <!-- Ground Station Node -->
                  <circle cx="30" cy="30" r="5" fill="rgba(8, 11, 17, 0.9)" stroke="var(--text-muted)" stroke-width="1.5" />
                  <circle cx="30" cy="30" r="2" fill="var(--accent-primary)" />
                  <text x="45" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10" letter-spacing="1">GROUND</text>

                  <!-- Signal Transmission Path -->
                  <line x1="100" y1="30" x2="300" y2="30" stroke="rgba(56, 189, 248, 0.2)" stroke-width="1" stroke-dasharray="4 4" />
                  <line x1="100" y1="30" x2="300" y2="30" class="signal-pulse-trace" stroke="var(--accent-primary)" stroke-width="1.25" />

                  <!-- NAVGAL Telemetry Node -->
                  <circle cx="330" cy="30" r="5" fill="var(--accent-primary)" />
                  <circle cx="330" cy="30" r="10" stroke="var(--accent-primary)" stroke-width="0.75" opacity="0.4" />
                  <text x="350" y="34" fill="var(--accent-primary)" font-family="var(--font-mono)" font-size="10" letter-spacing="1">NAVGAL</text>
                </svg>
              </div>

            </div>

            <!-- Right Column: Contact Form Component -->
            <div class="contact-form-col">
              ${this.contactForm.render()}
            </div>

          </div>
        </div>
      </section>
    `;
  }

  init() {
    this.contactForm.init();
  }
}
