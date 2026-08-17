/**
 * NAVGAL MissionSection Component
 * Company introduction & engineering mission with 2-column layout and animated orbital telemetry
 */

export class MissionSection {
  constructor(config) {
    this.config = config;
  }

  render() {
    return `
      <section class="section section-mission" id="about" aria-labelledby="mission-heading">
        <!-- Subtle Atmospheric Gradient Bridge -->
        <div class="mission-backdrop-glow" aria-hidden="true"></div>

        <div class="container">
          <div class="mission-grid">
            
            <!-- Left Column: Mission Statement & Company Introduction -->
            <div class="mission-copy-col">
              <!-- Telemetry Kicker -->
              <div class="mission-kicker reveal-on-scroll">
                <span class="brand-dot beacon-pulse"></span>
                <span>01 // ORIGIN & MISSION</span>
              </div>

              <!-- Primary Mission Headline (Original, 8 Words) -->
              <h2 class="mission-headline reveal-on-scroll delay-100" id="mission-heading">
                Accelerating Sustainable Access to Orbital and Deep Space Architecture
              </h2>

              <!-- Supporting Paragraph (Professional Aerospace Tone) -->
              <p class="mission-paragraph reveal-on-scroll delay-200">
                NAVGAL is an aerospace and space-technology company dedicated to developing next-generation launch systems, autonomous orbital vehicles, and scalable space logistics platforms. By uniting high-cadence engineering with sustainable orbital operations, we are laying the foundational infrastructure for interplanetary exploration.
              </p>

              <!-- Telemetry Data Strip (Conceptual Aerospace Labels) -->
              <div class="mission-telemetry-row reveal-on-scroll delay-300">
                <div class="mission-telemetry-item">
                  <span class="mission-telemetry-label">DOMAIN</span>
                  <span class="mission-telemetry-value">AEROSPACE SYSTEMS</span>
                </div>
                <div class="mission-telemetry-item">
                  <span class="mission-telemetry-label">FOCUS</span>
                  <span class="mission-telemetry-value">ORBITAL LOGISTICS</span>
                </div>
                <div class="mission-telemetry-item">
                  <span class="mission-telemetry-label">STATUS</span>
                  <span class="mission-telemetry-value" style="color: var(--accent-primary);">DEVELOPING</span>
                </div>
              </div>
            </div>

            <!-- Right Column: Abstract Aerospace Orbital Telemetry Visualization -->
            <div class="mission-visual-col reveal-on-scroll delay-200">
              <div class="orbital-telemetry-frame">
                <!-- Corner Telemetry Overlay Markers (Conceptual, Non-Factual) -->
                <div class="visual-corner-tag tag-top-left">SYS // ORBITAL-ARCH</div>
                <div class="visual-corner-tag tag-top-right">PLANE // PRIMARY</div>
                <div class="visual-corner-tag tag-bottom-left">TRAJECTORY // NOMINAL</div>
                <div class="visual-corner-tag tag-bottom-right">TEL // SYNC</div>

                <!-- Precision Vector Orbital Interface -->
                <div class="orbital-svg-container" aria-hidden="true">
                  <svg class="orbital-svg" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <!-- Subtle Radial Glow Filter -->
                      <filter id="orbital-glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                      </filter>

                      <!-- Path for Orbital Telemetry Node Movement -->
                      <path 
                        id="primary-orbit-path" 
                        d="M 200,65 A 145,85 25 1 1 199.9,65.01 Z" 
                      />
                    </defs>

                    <!-- Background Coordinate Grid Axes -->
                    <g opacity="0.18">
                      <line x1="200" y1="20" x2="200" y2="380" stroke="white" stroke-width="0.75" stroke-dasharray="4 4" />
                      <line x1="20" y1="200" x2="380" y2="200" stroke="white" stroke-width="0.75" stroke-dasharray="4 4" />
                      <circle cx="200" cy="200" r="170" stroke="white" stroke-width="0.5" />
                    </g>

                    <!-- Slow Rotating Outer Telemetry Ring -->
                    <g class="orbital-ring-slow" opacity="0.35">
                      <circle cx="200" cy="200" r="145" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="2 12" />
                      <circle cx="200" cy="200" r="115" stroke="white" stroke-width="0.75" stroke-dasharray="8 8" />
                      <!-- Cardinal Compass Markers -->
                      <circle cx="200" cy="55" r="2" fill="var(--accent-primary)" />
                      <circle cx="345" cy="200" r="2" fill="var(--accent-primary)" />
                      <circle cx="200" cy="345" r="2" fill="var(--accent-primary)" />
                      <circle cx="55" cy="200" r="2" fill="var(--accent-primary)" />
                    </g>

                    <!-- Counter Rotating Inner Coordinate Ring -->
                    <g class="orbital-ring-counter" opacity="0.25">
                      <circle cx="200" cy="200" r="80" stroke="var(--accent-primary)" stroke-width="0.75" stroke-dasharray="4 16" />
                      <line x1="200" y1="120" x2="200" y2="130" stroke="white" stroke-width="1" />
                      <line x1="200" y1="270" x2="200" y2="280" stroke="white" stroke-width="1" />
                    </g>

                    <!-- Primary Inclined Orbital Trajectory Path -->
                    <use href="#primary-orbit-path" stroke="var(--accent-primary)" stroke-width="1.25" stroke-dasharray="5 4" opacity="0.75" />

                    <!-- Planetoid / Central Wireframe Core -->
                    <g class="orbital-grid-pulse">
                      <circle cx="200" cy="200" r="30" fill="rgba(8, 11, 17, 0.9)" stroke="rgba(255, 255, 255, 0.25)" stroke-width="1" />
                      <ellipse cx="200" cy="200" rx="30" ry="10" stroke="rgba(255, 255, 255, 0.2)" stroke-width="0.75" />
                      <ellipse cx="200" cy="200" rx="10" ry="30" stroke="rgba(255, 255, 255, 0.15)" stroke-width="0.75" />
                      <circle cx="200" cy="200" r="3" fill="var(--accent-primary)" filter="url(#orbital-glow)" />
                    </g>

                    <!-- Smoothly Revolving Spacecraft / Telemetry Node along Orbit Path -->
                    <g filter="url(#orbital-glow)">
                      <circle r="3.5" fill="#ffffff">
                        <animateMotion 
                          dur="48s" 
                          repeatCount="indefinite" 
                          rotate="auto"
                        >
                          <mpath href="#primary-orbit-path" />
                        </animateMotion>
                      </circle>
                    </g>

                    <!-- Secondary Subtle Telemetry Node with Offset -->
                    <g opacity="0.75">
                      <circle r="2" fill="var(--accent-primary)">
                        <animateMotion 
                          dur="48s" 
                          begin="-24s"
                          repeatCount="indefinite" 
                          rotate="auto"
                        >
                          <mpath href="#primary-orbit-path" />
                        </animateMotion>
                      </circle>
                    </g>
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    `;
  }

  init() {}
}
