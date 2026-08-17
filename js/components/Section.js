/**
 * NAVGAL Section Container & Layout Helpers
 */

export class Section {
  static create({ id = '', className = '', isCinematic = false, content = '' }) {
    const classes = [
      'section',
      isCinematic ? 'section-cinematic' : '',
      className
    ].filter(Boolean).join(' ');

    return `
      <section class="${classes}" id="${id}">
        <div class="container">
          ${content}
        </div>
      </section>
    `;
  }
}
