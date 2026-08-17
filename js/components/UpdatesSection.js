/**
 * NAVGAL UpdatesSection Component
 * Orchestrates featured editorial update, secondary dispatches grid, and archive control.
 */

import { UPDATES_DATA } from '../data/updatesData.js';
import { UpdateCard } from './UpdateCard.js';

export class UpdatesSection {
  constructor(config) {
    this.config = config;
    this.updates = UPDATES_DATA;
  }

  render() {
    const featured = this.updates.find(u => u.featured) || this.updates[0];
    const secondary = this.updates.filter(u => u.id !== featured.id);

    const delayClasses = ['delay-100', 'delay-200', 'delay-300'];

    return `
      <section class="section section-updates" id="updates" aria-labelledby="updates-heading">
        <!-- Ambient Atmospheric Section Glow -->
        <div class="updates-backdrop-glow" aria-hidden="true"></div>

        <div class="container">
          
          <!-- Section Header -->
          <div class="updates-header">
            <div class="updates-kicker reveal-on-scroll">
              <span class="brand-dot beacon-pulse"></span>
              <span>06 // UPDATES</span>
            </div>

            <h2 class="updates-headline reveal-on-scroll delay-100" id="updates-heading">
              Engineering Dispatches & Development Progress
            </h2>

            <p class="updates-intro reveal-on-scroll delay-200">
              Documenting ongoing engineering initiatives, avionics testbeds, and orbital stewardship research across NAVGAL’s development laboratories.
            </p>
          </div>

          <!-- Featured Update: Large Editorial Layout -->
          ${UpdateCard.renderFeatured(featured)}

          <!-- Secondary Updates: 3-Column Structured Grid -->
          <div class="secondary-updates-grid">
            ${secondary.map((item, idx) => UpdateCard.renderSecondary(item, delayClasses[idx % delayClasses.length])).join('')}
          </div>

          <!-- Updates Archive Bar -->
          <div class="updates-archive-bar reveal-on-scroll">
            <span class="archive-status-label">ARCHIVE // DISPATCH INDEX (SAMPLE ARCHITECTURE)</span>
            <a href="#updates" class="archive-action-link" aria-label="View all engineering dispatches">
              <span>View All Dispatches</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>

        </div>
      </section>
    `;
  }

  init() {}
}
