/**
 * NAVGAL LoadingScreen Component
 * Minimal aerospace preloader and telemetry initialization transition
 */

export class LoadingScreen {
  constructor(config) {
    this.config = config;
  }

  render() {
    return `
      <div class="preloader-overlay" id="preloader-overlay">
        <div class="preloader-content">
          <div class="preloader-brand brand-logotype">
            ${this.config.company.name}
            <span class="brand-dot"></span>
          </div>

          <div class="preloader-bar-track">
            <div class="preloader-bar-fill" id="preloader-bar-fill"></div>
          </div>

          <div class="preloader-status" id="preloader-status-text">
            INITIALIZING SUBSYSTEMS...
          </div>
        </div>
      </div>
    `;
  }

  init(onComplete) {
    const overlay = document.getElementById('preloader-overlay');
    const bar = document.getElementById('preloader-bar-fill');
    const statusText = document.getElementById('preloader-status-text');

    if (!overlay || !bar) {
      if (onComplete) onComplete();
      return;
    }

    // Skip preloader if reduced motion is preferred
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      overlay.classList.add('is-loaded');
      if (onComplete) onComplete();
      return;
    }

    const steps = [
      { progress: 30, text: 'CALIBRATING OPTICS & TELEMETRY...' },
      { progress: 75, text: 'LOADING ORBITAL GRID...' },
      { progress: 100, text: 'SYSTEMS NOMINAL' }
    ];

    let currentStep = 0;

    const runStep = () => {
      if (currentStep < steps.length) {
        const step = steps[currentStep];
        bar.style.width = `${step.progress}%`;
        if (statusText) statusText.textContent = step.text;
        currentStep++;
        setTimeout(runStep, 250);
      } else {
        setTimeout(() => {
          overlay.classList.add('is-loaded');
          if (onComplete) onComplete();
        }, 300);
      }
    };

    setTimeout(runStep, 100);
  }
}
