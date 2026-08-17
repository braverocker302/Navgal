/**
 * NAVGAL FutureMissions Component
 * Long-term vision section with asymmetrical deep-space vector visualization,
 * 4 future-vision pillars, and a minimalist 5-stage conceptual development path.
 */

export class FutureMissions {
  constructor(config) {
    this.config = config;
  }

  render() {
    return `
      <section class="section section-future-missions" id="future" aria-labelledby="future-heading">
        <!-- Ambient Deep Space Atmospheric Glow -->
        <div class="future-backdrop-glow" aria-hidden="true"></div>

        <div class="container">
          
          <!-- Section Header -->
          <div class="future-header">
            <div class="future-kicker reveal-on-scroll">
              <span class="brand-dot beacon-pulse"></span>
              <span>05 // FUTURE MISSIONS</span>
            </div>

            <h2 class="future-headline reveal-on-scroll delay-100" id="future-heading">
              Extending Sovereign Capabilities Toward Deep Space Exploration
            </h2>

            <p class="future-intro reveal-on-scroll delay-200">
              NAVGAL looks beyond immediate orbital infrastructure to the broader horizon of deep space transport, autonomous planetary operations, and long-duration mission architectures. By establishing robust foundational technologies today, we architect scalable pathways for future exploration.
            </p>
          </div>

          <!-- Primary Cinematic Visual: Asymmetrical Deep Space Horizon & Interplanetary Trajectory -->
          <div class="future-visual-frame reveal-on-scroll delay-200">
            <!-- Corner Metadata Stamps -->
            <div class="visual-corner-tag tag-top-left">TRAJECTORY // FUTURE VECTOR</div>
            <div class="visual-corner-tag tag-top-right">STATUS // LONG-TERM VISION</div>

            <!-- Watermark Guaranteeing Factual Integrity -->
            <div class="env-watermark">CONCEPTUAL MISSION VISUALIZATION // FUTURE SYSTEM CONCEPT</div>

            <!-- SVG Deep Space Vector Canvas -->
            <svg class="future-svg-canvas" viewBox="0 0 800 340" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <!-- Planetary Horizon Atmospheric Glow -->
                <radialGradient id="horizon-glow" cx="0%" cy="100%" r="90%">
                  <stop offset="60%" stop-color="#040810" />
                  <stop offset="85%" stop-color="#0D223B" />
                  <stop offset="97%" stop-color="var(--accent-primary)" stop-opacity="0.6" />
                  <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0" />
                </radialGradient>

                <!-- Deep Space Spacecraft Glow Filter -->
                <filter id="probe-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>

                <!-- Outward Interplanetary Trajectory Curve -->
                <path id="interplanetary-path" d="M 80,290 C 220,240 420,160 760,40" />
              </defs>

              <!-- Celestial Background Coordinate Grid & Distant Stars -->
              <g opacity="0.12">
                <line x1="0" y1="170" x2="800" y2="170" stroke="white" stroke-width="0.5" stroke-dasharray="4 6" />
                <line x1="400" y1="0" x2="400" y2="340" stroke="white" stroke-width="0.5" stroke-dasharray="4 6" />
                <!-- Distant Navigational Crosshairs -->
                <g transform="translate(620, 100)" opacity="0.4">
                  <circle cx="0" cy="0" r="16" stroke="white" stroke-width="0.5" stroke-dasharray="2 4" />
                  <line x1="-20" y1="0" x2="20" y2="0" stroke="var(--accent-primary)" stroke-width="0.75" />
                  <line x1="0" y1="-20" x2="0" y2="20" stroke="var(--accent-primary)" stroke-width="0.75" />
                </g>
              </g>

              <!-- Distant Planetary Horizon Arc (Lower Left Region) -->
              <g class="distant-horizon-glow">
                <!-- Outer Atmospheric Shell -->
                <path d="M -80,480 A 460,460 0 0,1 380,480 Z" fill="url(#horizon-glow)" />
                <!-- Solid Core Horizon Line -->
                <path d="M -80,480 A 450,450 0 0,1 370,480" stroke="rgba(56, 189, 248, 0.45)" stroke-width="1.25" fill="none" />
                <!-- Subtle Meridian Arcs on Planetary Edge -->
                <path d="M -20,480 A 450,300 0 0,1 280,480" stroke="rgba(255, 255, 255, 0.15)" stroke-width="0.75" stroke-dasharray="3 3" fill="none" />
              </g>

              <!-- Outward Extending Trajectory Path -->
              <use href="#interplanetary-path" stroke="rgba(56, 189, 248, 0.35)" stroke-width="1" stroke-dasharray="6 4" />
              <use href="#interplanetary-path" class="interplanetary-vector-trace" stroke="var(--accent-primary)" stroke-width="1.5" stroke-dasharray="12 12" />

              <!-- Departure Orbital Staging Ring -->
              <ellipse cx="140" cy="270" rx="35" ry="18" transform="rotate(-15 140 270)" stroke="rgba(255, 255, 255, 0.3)" stroke-width="0.75" stroke-dasharray="3 3" />
              <circle cx="140" cy="270" r="2" fill="var(--accent-primary)" />

              <!-- Minimal Conceptual Spacecraft Probe Silhouette (Moving Outward) -->
              <g filter="url(#probe-glow)">
                <circle r="3.5" fill="#ffffff">
                  <animateMotion dur="55s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#interplanetary-path" />
                  </animateMotion>
                </circle>
              </g>

              <!-- Vector Projection Guidance Vectors -->
              <line x1="760" y1="40" x2="790" y2="30" stroke="var(--accent-primary)" stroke-width="1" stroke-dasharray="2 2" opacity="0.6" />
            </svg>
          </div>

          <!-- Future Vision Pillars (4 Columns) -->
          <div class="future-pillars-section">
            <div class="future-pillars-header reveal-on-scroll">
              <span class="future-pillars-title">Long-Term Exploration Architecture</span>
              <span class="vision-status-tag">
                <span class="brand-dot"></span>
                <span>FUTURE VISION ROADMAP</span>
              </span>
            </div>

            <div class="future-pillars-grid">
              
              <!-- Pillar 1: Advanced Propulsion -->
              <div class="vision-card reveal-on-scroll delay-100">
                <div>
                  <div class="vision-card-header">
                    <span class="vision-card-index">01</span>
                    <span class="vision-card-badge">LONG-TERM VISION</span>
                  </div>
                  <h3 class="vision-card-title">Advanced Propulsion</h3>
                  <p class="vision-card-desc">
                    Long-term development of high-efficiency, multi-regime propulsion systems designed for extended deep-space transit and interplanetary velocity increments.
                  </p>
                </div>
                <div class="vision-card-footer">
                  <span class="vision-card-tag">PROPULSION TRANSIT</span>
                </div>
              </div>

              <!-- Pillar 2: Autonomous Operations -->
              <div class="vision-card reveal-on-scroll delay-200">
                <div>
                  <div class="vision-card-header">
                    <span class="vision-card-index">02</span>
                    <span class="vision-card-badge">RESEARCH FOCUS</span>
                  </div>
                  <h3 class="vision-card-title">Autonomous Deep Space</h3>
                  <p class="vision-card-desc">
                    Exploring autonomous celestial navigation, distributed sensor fusion, and adaptive state estimation for communication-delayed deep-space exploration probes.
                  </p>
                </div>
                <div class="vision-card-footer">
                  <span class="vision-card-tag">AUTONOMOUS GNC</span>
                </div>
              </div>

              <!-- Pillar 3: Orbital Infrastructure -->
              <div class="vision-card reveal-on-scroll delay-300">
                <div>
                  <div class="vision-card-header">
                    <span class="vision-card-index">03</span>
                    <span class="vision-card-badge">FUTURE ARCHITECTURE</span>
                  </div>
                  <h3 class="vision-card-title">Orbital Logistics</h3>
                  <p class="vision-card-desc">
                    Advancing modular space platforms, in-orbit refueling interfaces, and orbital transfer nodes for sustained interplanetary departure staging.
                  </p>
                </div>
                <div class="vision-card-footer">
                  <span class="vision-card-tag">STAGING PLATFORMS</span>
                </div>
              </div>

              <!-- Pillar 4: Expeditionary Exploration -->
              <div class="vision-card reveal-on-scroll delay-400">
                <div>
                  <div class="vision-card-header">
                    <span class="vision-card-index">04</span>
                    <span class="vision-card-badge">CONCEPTUAL GOAL</span>
                  </div>
                  <h3 class="vision-card-title">Deep Space Probes</h3>
                  <p class="vision-card-desc">
                    Investigating scalable, radiation-hardened exploration probes and robust power architectures engineered for long-duration science payloads.
                  </p>
                </div>
                <div class="vision-card-footer">
                  <span class="vision-card-tag">LONG-RANGE MISSIONS</span>
                </div>
              </div>

            </div>
          </div>

          <!-- Conceptual Development Path / Non-Calendar Roadmap -->
          <div class="development-path-container reveal-on-scroll">
            <div class="dev-path-header">
              <span class="dev-path-title">Conceptual Development Path</span>
              <span class="dev-path-subtitle">NON-CALENDAR ENGINEERING PHASING // CONCEPTUAL</span>
            </div>

            <div class="dev-path-timeline">
              
              <!-- Phase 1: Foundation (Current) -->
              <div class="timeline-step">
                <div class="timeline-node">
                  <span class="timeline-dot"></span>
                  <span class="timeline-step-index">01</span>
                </div>
                <h4 class="timeline-step-title">Foundation</h4>
                <p class="timeline-step-desc">Core propulsion research, simulation testbeds, and foundational subsystem development.</p>
              </div>

              <!-- Phase 2: Flight Systems (Current / Active) -->
              <div class="timeline-step">
                <div class="timeline-node">
                  <span class="timeline-dot"></span>
                  <span class="timeline-step-index">02</span>
                </div>
                <h4 class="timeline-step-title">Flight Systems</h4>
                <p class="timeline-step-desc">Suborbital flight testing, autonomous guidance validation, and avionics testbeds.</p>
              </div>

              <!-- Phase 3: Orbital Systems (Long-term) -->
              <div class="timeline-step">
                <div class="timeline-node">
                  <span class="timeline-dot is-future"></span>
                  <span class="timeline-step-index is-future">03</span>
                </div>
                <h4 class="timeline-step-title">Orbital Systems</h4>
                <p class="timeline-step-desc">Modular orbital platforms, payload deployment, and orbital maneuvering capabilities.</p>
              </div>

              <!-- Phase 4: Sustainable Space (Long-term) -->
              <div class="timeline-step">
                <div class="timeline-node">
                  <span class="timeline-dot is-future"></span>
                  <span class="timeline-step-index is-future">04</span>
                </div>
                <h4 class="timeline-step-title">Sustainable Space</h4>
                <p class="timeline-step-desc">Active debris mitigation integration, controlled de-orbit systems, and orbital stewardship.</p>
              </div>

              <!-- Phase 5: Deep Space (Future Vision) -->
              <div class="timeline-step">
                <div class="timeline-node">
                  <span class="timeline-dot is-future"></span>
                  <span class="timeline-step-index is-future">05</span>
                </div>
                <h4 class="timeline-step-title">Deep Space</h4>
                <p class="timeline-step-desc">Long-term exploration systems, interplanetary probes, and deep-space infrastructure.</p>
              </div>

            </div>
          </div>

        </div>
      </section>
    `;
  }

  init() {}
}
