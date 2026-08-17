/**
 * NAVGAL UpdateCard Component
 * Reusable card generator for featured editorial layouts and secondary grid items.
 */

export class UpdateCard {
  /**
   * Return a technical vector schematic SVG for placeholders
   */
  static getPlaceholderSvg(type) {
    switch (type) {
      case 'AVIONICS_TESTBED':
        return `
          <svg class="vector-schematic-svg" viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <g opacity="0.15">
              <line x1="20" y1="140" x2="440" y2="140" stroke="white" stroke-width="0.75" stroke-dasharray="4 4" />
              <line x1="230" y1="20" x2="230" y2="260" stroke="white" stroke-width="0.75" stroke-dasharray="4 4" />
            </g>
            <!-- Core Avionics Rack Box -->
            <rect x="140" y="70" width="180" height="140" stroke="var(--accent-primary)" stroke-width="1.25" fill="rgba(8, 11, 17, 0.9)" />
            <rect x="160" y="90" width="140" height="40" stroke="rgba(255, 255, 255, 0.3)" stroke-width="0.75" />
            <circle cx="180" cy="110" r="3" fill="var(--accent-primary)" />
            <circle cx="200" cy="110" r="3" fill="#ffffff" />
            <!-- Signal Traces -->
            <path d="M 50 140 L 140 140 M 320 140 L 410 140" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="4 2" />
            <circle cx="50" cy="140" r="3" fill="white" />
            <circle cx="410" cy="140" r="3" fill="white" />
            <!-- Attitude Vectors -->
            <line x1="230" y1="160" x2="270" y2="185" stroke="#ffffff" stroke-width="1.25" />
            <polygon points="270,185 260,182 265,176" fill="#ffffff" />
          </svg>
        `;

      case 'BUS_DIAGRAM':
        return `
          <svg class="vector-schematic-svg" viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <g opacity="0.15">
              <rect x="30" y="30" width="300" height="140" stroke="white" stroke-width="0.75" stroke-dasharray="4 4" />
            </g>
            <!-- Central Bus Spine -->
            <line x1="60" y1="100" x2="300" y2="100" stroke="var(--accent-primary)" stroke-width="2" />
            <!-- Node Blocks -->
            <rect x="80" y="60" width="40" height="30" stroke="rgba(255, 255, 255, 0.5)" stroke-width="1" fill="rgba(8, 11, 17, 0.8)" />
            <line x1="100" y1="90" x2="100" y2="100" stroke="var(--accent-primary)" stroke-width="1" />
            <rect x="160" y="110" width="40" height="30" stroke="var(--accent-primary)" stroke-width="1" fill="rgba(8, 11, 17, 0.8)" />
            <line x1="180" y1="100" x2="180" y2="110" stroke="var(--accent-primary)" stroke-width="1" />
            <rect x="240" y="60" width="40" height="30" stroke="rgba(255, 255, 255, 0.5)" stroke-width="1" fill="rgba(8, 11, 17, 0.8)" />
            <line x1="260" y1="90" x2="260" y2="100" stroke="var(--accent-primary)" stroke-width="1" />
          </svg>
        `;

      case 'ORBIT_RESEARCH':
        return `
          <svg class="vector-schematic-svg" viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <ellipse cx="180" cy="100" rx="120" ry="55" stroke="rgba(255, 255, 255, 0.2)" stroke-width="0.75" stroke-dasharray="4 4" />
            <ellipse cx="180" cy="100" rx="80" ry="35" stroke="var(--accent-primary)" stroke-width="1.25" opacity="0.8" />
            <circle cx="180" cy="100" r="14" fill="rgba(8, 11, 17, 0.9)" stroke="rgba(255, 255, 255, 0.4)" stroke-width="1" />
            <circle cx="240" cy="85" r="3" fill="#ffffff" />
            <circle cx="120" cy="115" r="2" fill="var(--accent-primary)" />
          </svg>
        `;

      case 'ROADMAP_GRAPHIC':
      default:
        return `
          <svg class="vector-schematic-svg" viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <line x1="40" y1="100" x2="320" y2="100" stroke="rgba(255, 255, 255, 0.2)" stroke-width="1" stroke-dasharray="4 4" />
            <circle cx="90" cy="100" r="5" fill="var(--accent-primary)" />
            <circle cx="180" cy="100" r="4" fill="rgba(8, 11, 17, 0.9)" stroke="white" stroke-width="1.5" />
            <circle cx="270" cy="100" r="4" fill="rgba(8, 11, 17, 0.9)" stroke="rgba(255, 255, 255, 0.4)" stroke-width="1" />
            <path d="M 90 90 L 180 60 L 270 40" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="2 2" />
          </svg>
        `;
    }
  }

  /**
   * Render Large Editorial Featured Update Card
   */
  static renderFeatured(update) {
    const mediaHtml = update.image 
      ? `<img src="${update.image}" alt="${update.title}" loading="lazy" class="program-media-img" />`
      : this.getPlaceholderSvg(update.placeholderType);

    return `
      <article class="featured-update-card reveal-on-scroll" aria-labelledby="featured-update-heading">
        <div class="featured-update-grid">
          
          <!-- Media Column -->
          <div class="featured-update-media">
            <div class="visual-corner-tag tag-top-left">${update.id}</div>
            <div class="media-placeholder-label">${update.tag || 'EDITORIAL VISUALIZATION'}</div>
            ${mediaHtml}
          </div>

          <!-- Content Column -->
          <div class="featured-update-content">
            <div>
              <div class="update-meta-row">
                <span class="update-category-badge">${update.category}</span>
                <span class="update-id-tag">${update.status}</span>
              </div>

              <h3 class="featured-update-title" id="featured-update-heading">
                ${update.title}
              </h3>

              <p class="featured-update-excerpt">
                ${update.excerpt}
              </p>
            </div>

            <div class="featured-update-footer">
              <span class="update-date-stamp">${update.date}</span>
              <a href="${update.href}" class="update-cta-link" aria-label="Read full log entry: ${update.title}">
                <span>Read Log Entry</span>
                <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </article>
    `;
  }

  /**
   * Render Secondary Update Card for Multi-Column Grid
   */
  static renderSecondary(update, delayClass = '') {
    const mediaHtml = update.image 
      ? `<img src="${update.image}" alt="${update.title}" loading="lazy" class="program-media-img" />`
      : this.getPlaceholderSvg(update.placeholderType);

    return `
      <article class="secondary-update-card reveal-on-scroll ${delayClass}">
        <!-- Top Media -->
        <div class="secondary-card-media">
          <div class="visual-corner-tag tag-top-left">${update.id}</div>
          <div class="media-placeholder-label">${update.tag || 'EDITORIAL VISUALIZATION'}</div>
          ${mediaHtml}
        </div>

        <!-- Body -->
        <div class="secondary-card-body">
          <div>
            <div class="update-meta-row">
              <span class="update-category-badge">${update.category}</span>
              <span class="update-id-tag">${update.status}</span>
            </div>

            <h4 class="secondary-card-title">
              ${update.title}
            </h4>

            <p class="secondary-card-excerpt">
              ${update.excerpt}
            </p>
          </div>

          <div class="secondary-card-footer">
            <span class="update-date-stamp">${update.date}</span>
            <a href="${update.href}" class="update-cta-link" aria-label="Read entry: ${update.title}">
              <span>Read Log</span>
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </article>
    `;
  }
}
