/**
 * NAVGAL Hero Component
 * Full-screen cinematic landing experience with 4-layer overlay,
 * video asset hook, minimal aerospace typography, CTA pair, bottom telemetry, and scroll parallax.
 */

export class Hero {
  constructor(config) {
    this.config = config;
    this.heroSectionEl = null;
    this.heroContentEl = null;
    this.videoEl = null;
    this.handleScrollParallax = null;
  }

  render() {
    const { company, media } = this.config;

    return `
      <section class="hero-section" id="hero">
        <!-- Hero Background Media Wrapper -->
        <div class="hero-media-wrapper" id="hero-media-wrapper">
          <!-- Standby Deep Space Ambient Backdrop -->
          <div class="hero-standby-backdrop" id="hero-standby-backdrop"></div>

          <!-- Video Slot - Configured for exact asset: assets/videos/navgal-hero.mp4 -->
          <video 
            id="hero-bg-video" 
            class="hero-video" 
            autoplay 
            muted 
            loop 
            playsinline 
            preload="auto"
            tabindex="-1"
            aria-hidden="true"
          >
            <source src="${media.heroVideoPath}" type="video/mp4">
          </video>
        </div>

        <!-- 4-Layer Cinematic Overlay System -->
        <!-- Layer 1: Subtle black/space tint -->
        <div class="hero-overlay-tint"></div>

        <!-- Layer 2: Gentle radial atmospheric gradient -->
        <div class="hero-overlay-atmospheric"></div>

        <!-- Layer 3: Subtle vertical gradient for text readability near bottom -->
        <div class="hero-overlay-gradient-vertical"></div>

        <!-- Layer 4: Very subtle vignette around the edges -->
        <div class="hero-overlay-vignette"></div>

        <!-- Hero Content Layer -->
        <div class="container hero-content" id="hero-content">
          <div class="hero-content-inner reveal-on-scroll is-revealed">
            <!-- Telemetry Kicker -->
            <div class="hero-telemetry-kicker">
              <span class="brand-dot beacon-pulse"></span>
              <span>NAVGAL // ORBITAL & DEEP SPACE SYSTEMS</span>
            </div>

            <!-- Primary Statement -->
            <h1 class="hero-heading">
              Pioneering Next-Generation Orbital Architecture
            </h1>

            <!-- Lead Substatement -->
            <p class="hero-subtext">
              Engineering advanced propulsion, high-cadence launch systems, and orbital sustainability platforms for interplanetary space operations.
            </p>

            <!-- At most two CTA actions -->
            <div class="hero-actions">
              <a href="#about" class="btn btn-primary" id="hero-primary-cta">
                <span>Explore NAVGAL</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="#about" class="btn btn-secondary" id="hero-secondary-cta">
                <span>Our Mission</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Bottom Telemetry Bar -->
        <div class="hero-footer-bar">
          <div class="container hero-footer-container">
            <!-- Left Info -->
            <div class="hero-telemetry-left">
              <span>NAVGAL AEROSPACE SYSTEMS</span>
              <span style="color: var(--border-medium);">//</span>
              <span>ORBITAL & DEEP SPACE</span>
            </div>

            <!-- Center Status -->
            <div class="hero-telemetry-center">
              <span class="brand-dot"></span>
              <span>TELEMETRY STATUS: NOMINAL</span>
            </div>

            <!-- Right Scroll Indicator -->
            <a href="#about" class="hero-scroll-indicator" id="hero-scroll-cue" aria-label="Scroll to explore NAVGAL mission">
              <div class="scroll-mouse-icon">
                <div class="scroll-mouse-wheel"></div>
              </div>
              <span>SCROLL TO EXPLORE</span>
            </a>
          </div>
        </div>
      </section>
    `;
  }

  init() {
    this.heroSectionEl = document.getElementById('hero');
    this.heroContentEl = document.getElementById('hero-content');
    this.videoEl = document.getElementById('hero-bg-video');
    const backdropEl = document.getElementById('hero-standby-backdrop');

    // Video Loading & Autoplay handling
    if (this.videoEl) {
      const handleVideoReady = () => {
        this.videoEl.classList.add('is-ready');
        if (backdropEl) backdropEl.style.opacity = '0.3';
      };

      if (this.videoEl.readyState >= 2) {
        handleVideoReady();
      } else {
        this.videoEl.addEventListener('loadeddata', handleVideoReady);
        this.videoEl.addEventListener('canplay', handleVideoReady);
      }

      // Fallback if video file is not yet on disk
      this.videoEl.addEventListener('error', () => {
        this.videoEl.style.display = 'none';
        if (backdropEl) backdropEl.style.opacity = '1';
      });

      const playPromise = this.videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          this.videoEl.muted = true;
          this.videoEl.play().catch(() => {});
        });
      }
    }

    // Scroll Parallax & Opacity Fade on Scroll
    if (this.heroContentEl && this.heroSectionEl) {
      this.handleScrollParallax = () => {
        const scrollY = window.scrollY;
        const heroHeight = this.heroSectionEl.offsetHeight;

        if (scrollY <= heroHeight) {
          const progress = scrollY / heroHeight;
          const translateY = scrollY * 0.28;
          const opacity = Math.max(0, 1 - progress * 1.6);
          this.heroContentEl.style.transform = `translate3d(0, ${translateY}px, 0)`;
          this.heroContentEl.style.opacity = opacity.toString();
        }
      };

      window.addEventListener('scroll', this.handleScrollParallax, { passive: true });
    }

    // Smooth scroll for scroll cue
    const scrollCue = document.getElementById('hero-scroll-cue');
    if (scrollCue) {
      scrollCue.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('about');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }
}
