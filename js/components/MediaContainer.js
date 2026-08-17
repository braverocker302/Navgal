/**
 * NAVGAL MediaContainer Component
 * Supports responsive aspect ratios (16:9, 21:9, 4:3), gradient shading, and telemetry badges
 */

export class MediaContainer {
  static create({
    src = '',
    alt = '',
    aspectRatio = '16-9', // '16-9' | '21-9' | '4-3' | '1-1'
    tag = '',
    isVideo = false,
    className = ''
  }) {
    return `
      <div class="media-frame media-${aspectRatio} ${className} reveal-on-scroll">
        ${isVideo ? `
          <video class="media-content" autoplay muted loop playsinline src="${src}"></video>
        ` : `
          <img class="media-content" src="${src}" alt="${alt}" loading="lazy">
        `}
        <div class="media-overlay-gradient"></div>
        ${tag ? `<div class="media-tag-overlay">${tag}</div>` : ''}
      </div>
    `;
  }
}
