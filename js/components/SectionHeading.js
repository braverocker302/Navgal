/**
 * NAVGAL Section Heading Component
 * Standardized aerospace header with technical kicker, title, and descriptive subtitle
 */

export class SectionHeading {
  static create({ kicker = '', title = '', subtitle = '', centered = false, className = '' }) {
    const alignmentClass = centered ? 'centered' : '';
    
    return `
      <div class="section-heading-wrapper ${alignmentClass} ${className} reveal-on-scroll">
        ${kicker ? `
          <div class="section-kicker">
            <span>${kicker}</span>
          </div>
        ` : ''}
        
        <h2 class="section-title">${title}</h2>
        
        ${subtitle ? `
          <p class="section-subtitle">${subtitle}</p>
        ` : ''}
      </div>
    `;
  }
}
