/**
 * NAVGAL TextBlock & Spec Card Components
 * Standardized telemetry surfaces, data counters, and feature blocks
 */

export class TextBlock {
  // Telemetry Feature Card
  static createCard({ 
    index = '', 
    title = '', 
    description = '', 
    badge = '', 
    className = '' 
  }) {
    return `
      <div class="card card-telemetry card-glass ${className} reveal-on-scroll">
        <div>
          <div class="card-header">
            ${index ? `<span class="card-index">${index}</span>` : ''}
            ${badge ? `<span class="telemetry-badge">${badge}</span>` : ''}
          </div>
          <h3 class="card-title">${title}</h3>
          <p class="card-body">${description}</p>
        </div>
      </div>
    `;
  }

  // Stat / Metric Block
  static createStat({ value = '', label = '', unit = '', kicker = '' }) {
    return `
      <div class="stat-block reveal-on-scroll">
        ${kicker ? `<div class="section-kicker"><span>${kicker}</span></div>` : ''}
        <div class="stat-value">
          ${value}${unit ? `<span class="metric-unit" style="font-size: 0.5em; margin-left: 4px; color: var(--accent-primary);">${unit}</span>` : ''}
        </div>
        <div class="stat-label">${label}</div>
      </div>
    `;
  }
}
