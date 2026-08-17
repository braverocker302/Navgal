/**
 * NAVGAL Button Component Builder
 * Supports primary, secondary/glass, ghost, and telemetry link styles
 */

export class Button {
  static create({ 
    text = 'Button', 
    href = '', 
    variant = 'primary', // 'primary' | 'secondary' | 'ghost' | 'telemetry'
    size = 'md',        // 'sm' | 'md' | 'lg'
    icon = null,
    className = '',
    id = '',
    target = ''
  }) {
    const isLink = Boolean(href);
    const tag = isLink ? 'a' : 'button';
    const variantClass = `btn-${variant}`;
    const sizeClass = size === 'md' ? '' : `btn-${size}`;
    const fullClassName = `btn ${variantClass} ${sizeClass} ${className}`.trim();
    
    const hrefAttr = isLink ? `href="${href}"` : '';
    const targetAttr = isLink && target ? `target="${target}" rel="noopener noreferrer"` : '';
    const idAttr = id ? `id="${id}"` : '';

    const iconHtml = icon ? `
      <span class="btn-icon">${icon}</span>
    ` : '';

    return `
      <${tag} ${idAttr} ${hrefAttr} ${targetAttr} class="${fullClassName}">
        <span>${text}</span>
        ${iconHtml}
      </${tag}>
    `;
  }
}
