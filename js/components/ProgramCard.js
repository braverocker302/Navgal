/**
 * NAVGAL ProgramCard Reusable Component
 * Standardized aerospace program cards for featured and secondary catalogue entries
 */

export class ProgramCard {
  /**
   * Helper to generate a status badge HTML
   */
  static renderStatusBadge(status = 'DEVELOPMENT') {
    const normalized = status.toUpperCase();
    let statusClass = 'status-development';

    if (normalized === 'RESEARCH') statusClass = 'status-research';
    else if (normalized === 'CONCEPT') statusClass = 'status-concept';
    else if (normalized === 'TESTING') statusClass = 'status-testing';

    return `
      <span class="program-status-badge ${statusClass}">
        <span class="status-dot"></span>
        <span>${normalized}</span>
      </span>
    `;
  }

  /**
   * Render Featured Program Card (Large Editorial Layout)
   */
  static renderFeatured({
    id = 'PRG // NAV-01',
    title = 'NAV-1',
    subtitle = 'Flight Systems & Autonomous Guidance',
    category = 'FLIGHT SYSTEMS',
    status = 'DEVELOPMENT',
    description = '',
    mediaPlaceholderText = 'PROGRAM VISUALIZATION // AVIONICS ARCHITECTURE',
    mediaSlotHtml = '',
    ctaText = 'Explore Program',
    ctaHref = '#projects',
    className = ''
  }) {
    const statusBadge = this.renderStatusBadge(status);

    return `
      <article class="featured-program-card ${className} reveal-on-scroll">
        <!-- Media Area (Left / Top) -->
        <div class="featured-media-wrapper">
          <div class="featured-media-content">
            ${mediaSlotHtml}
          </div>
          <div class="media-tag-banner">${mediaPlaceholderText}</div>
        </div>

        <!-- Program Content Area (Right / Below) -->
        <div class="featured-content-col">
          <div>
            <div class="featured-header-row">
              <span class="featured-program-id">${id}</span>
              ${statusBadge}
            </div>

            <h3 class="featured-program-title">${title}</h3>
            <div class="featured-program-subtitle">${subtitle}</div>
            
            <p class="featured-program-desc">${description}</p>
          </div>

          <div class="featured-footer-row">
            <span class="telemetry-badge">${category}</span>
            <a href="${ctaHref}" class="btn-telemetry">
              <span>${ctaText}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /**
   * Render Secondary Program Card (Standard 2-Column Grid Layout)
   */
  static renderSecondary({
    id = 'PRG // 02',
    title = 'Program Title',
    subtitle = 'Category',
    category = 'SYSTEMS',
    status = 'RESEARCH',
    description = '',
    mediaPlaceholderText = 'PROGRAM VISUALIZATION',
    mediaSlotHtml = '',
    ctaText = 'View Program',
    ctaHref = '#projects',
    className = ''
  }) {
    const statusBadge = this.renderStatusBadge(status);

    return `
      <article class="secondary-program-card ${className} reveal-on-scroll">
        <!-- Media Area -->
        <div class="secondary-media-wrapper">
          <div class="secondary-media-content">
            ${mediaSlotHtml}
          </div>
          <div class="media-tag-banner">${mediaPlaceholderText}</div>
        </div>

        <!-- Content Body -->
        <div class="secondary-content-body">
          <div class="featured-header-row">
            <span class="featured-program-id">${id}</span>
            ${statusBadge}
          </div>

          <h3 class="secondary-program-title">${title}</h3>
          <div class="featured-program-subtitle">${subtitle}</div>
          
          <p class="secondary-program-desc">${description}</p>
        </div>

        <!-- Footer Row -->
        <div class="secondary-footer-row">
          <span class="telemetry-badge">${category}</span>
          <a href="${ctaHref}" class="btn-telemetry">
            <span>${ctaText}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </a>
        </div>
      </article>
    `;
  }
}
