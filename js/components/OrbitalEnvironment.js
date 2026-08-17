/**
 * NAVGAL OrbitalEnvironment Component
 * Space sustainability & orbital environment visualization with stylized Earth,
 * multi-plane trajectories, sparse debris nodes, and interactive telemetry tooltips.
 */

export class OrbitalEnvironment {
  constructor(config) {
    this.config = config;
  }

  render() {
    return `
      <section class="section section-orbital-env" id="sustainability" aria-labelledby="orbital-env-heading">
        <!-- Subtle Atmospheric Gradient Bridge -->
        <div class="orbital-env-backdrop-glow" aria-hidden="true"></div>

        <div class="container">
          <div class="orbital-env-grid">
            
            <!-- Left Column: Narrative & Sustainability Pillars -->
            <div class="orbital-env-copy-col">
              <div class="orbital-env-kicker reveal-on-scroll">
                <span class="brand-dot beacon-pulse"></span>
                <span>04 // ORBITAL ENVIRONMENT</span>
              </div>

              <h2 class="orbital-env-headline reveal-on-scroll delay-100" id="orbital-env-heading">
                Preserving Orbital Pathways for the Future of Space Access
              </h2>

              <p class="orbital-env-paragraph reveal-on-scroll delay-200">
                As commercial and sovereign orbital activity accelerates, the long-term viability of space exploration depends on responsible orbital management. NAVGAL investigates active debris mitigation concepts, controlled de-orbit architectures, and non-intrusive trajectory tracking to ensure congested orbital regimes remain sustainable for future generations.
              </p>

              <!-- Sustainability Pillars -->
              <div class="sustainability-pillars-list reveal-on-scroll delay-300">
                <div class="pillar-item">
                  <span class="pillar-index">01</span>
                  <div class="pillar-content">
                    <h4>Controlled De-orbit Systems</h4>
                    <p>Researching autonomous deceleration and passive disposal mechanisms for end-of-life orbital platforms.</p>
                  </div>
                </div>

                <div class="pillar-item">
                  <span class="pillar-index">02</span>
                  <div class="pillar-content">
                    <h4>Orbital Traffic Awareness</h4>
                    <p>Exploring predictive trajectory modeling and non-intrusive tracking architectures for congested orbital planes.</p>
                  </div>
                </div>

                <div class="pillar-item">
                  <span class="pillar-index">03</span>
                  <div class="pillar-content">
                    <h4>Sustainable Spacecraft Design</h4>
                    <p>Engineering modular satellite buses and payloads designed for zero-fragmentation and environmental stewardship.</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Column: Large Cinematic Orbital Visualization -->
            <div class="orbital-env-visual-col reveal-on-scroll delay-200">
              <div class="orbital-environment-frame">
                
                <!-- Corner Metadata Stamps -->
                <div class="visual-corner-tag tag-top-left">ENV // ORBITAL-GRID</div>
                <div class="visual-corner-tag tag-top-right">MONITOR // CONCEPTUAL</div>
                
                <!-- Interactive Hover Tooltip -->
                <div class="env-tooltip" id="env-tooltip" role="status" aria-live="polite">
                  <span id="env-tooltip-text">NODE // MONITORED PLATFORM</span>
                </div>

                <!-- Watermark Guaranteeing Factual Integrity -->
                <div class="env-watermark">CONCEPTUAL VISUALIZATION // NOT REAL-TIME DATA</div>

                <!-- Vector Orbital Environment SVG -->
                <svg class="orbital-environment-svg" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <defs>
                    <!-- Earth Atmospheric Glow Gradient -->
                    <radialGradient id="earth-atmo" cx="50%" cy="50%" r="50%">
                      <stop offset="60%" stop-color="#08101C" />
                      <stop offset="85%" stop-color="#0E2A4A" />
                      <stop offset="98%" stop-color="var(--accent-primary)" stop-opacity="0.5" />
                      <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0" />
                    </radialGradient>

                    <!-- Glow Filter for Active Nodes -->
                    <filter id="node-glow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>

                    <!-- Orbital Trajectory Curves -->
                    <path id="orbit-curve-alpha" d="M 250,90 A 160,85 15 1 1 249.9,90.01 Z" />
                    <path id="orbit-curve-beta" d="M 250,60 A 190,110 -25 1 1 249.9,60.01 Z" />
                    <path id="orbit-curve-polar" d="M 250,40 A 210,135 65 1 1 249.9,40.01 Z" />
                  </defs>

                  <!-- Coordinate Plane Background Grid -->
                  <g opacity="0.1">
                    <circle cx="250" cy="250" r="230" stroke="white" stroke-width="0.5" stroke-dasharray="2 6" />
                    <circle cx="250" cy="250" r="170" stroke="white" stroke-width="0.5" stroke-dasharray="4 8" />
                    <line x1="250" y1="10" x2="250" y2="490" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                    <line x1="10" y1="250" x2="490" y2="250" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                  </g>

                  <!-- Stylized Dark Wireframe Earth -->
                  <g class="earth-atmosphere-glow">
                    <!-- Atmospheric Base Sphere -->
                    <circle cx="250" cy="250" r="64" fill="url(#earth-atmo)" />
                    <!-- Core Body -->
                    <circle cx="250" cy="250" r="54" fill="#060A12" stroke="rgba(56, 189, 248, 0.4)" stroke-width="1" />
                    
                    <!-- Latitude / Longitude Wireframe Grid -->
                    <g class="earth-wireframe-lines" stroke="rgba(255, 255, 255, 0.4)" stroke-width="0.5">
                      <ellipse cx="250" cy="250" rx="54" ry="20" stroke-dasharray="2 2" />
                      <ellipse cx="250" cy="250" rx="54" ry="38" stroke-dasharray="2 2" />
                      <ellipse cx="250" cy="250" rx="20" ry="54" stroke-dasharray="2 2" />
                      <ellipse cx="250" cy="250" rx="38" ry="54" stroke-dasharray="2 2" />
                    </g>
                    <!-- Sub-satellite Point Marker -->
                    <circle cx="250" cy="250" r="2" fill="var(--accent-primary)" />
                  </g>

                  <!-- Trajectory Plane Alpha (LEO Inclined) -->
                  <g class="orbit-plane-alpha">
                    <use href="#orbit-curve-alpha" stroke="var(--accent-primary)" stroke-width="1" opacity="0.6" stroke-dasharray="6 4" />
                    <!-- Monitored Spacecraft Node 1 -->
                    <g filter="url(#node-glow)" class="orbital-node-interactive" data-node-label="PLATFORM // ORBITAL NODE 01 [LEO]" tabindex="0">
                      <circle r="4" fill="#ffffff">
                        <animateMotion dur="50s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-alpha" />
                        </animateMotion>
                      </circle>
                    </g>
                    <!-- Sparse Conceptual Debris Fragment A -->
                    <g class="orbital-node-interactive" data-node-label="FRAGMENT // CATALOGUED 09A [DRIFT]" tabindex="0" opacity="0.65">
                      <circle r="1.75" fill="var(--accent-primary)">
                        <animateMotion dur="50s" begin="-18s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-alpha" />
                        </animateMotion>
                      </circle>
                    </g>
                    <!-- Sparse Conceptual Debris Fragment B -->
                    <g class="orbital-node-interactive" data-node-label="FRAGMENT // CATALOGUED 12B [DRIFT]" tabindex="0" opacity="0.5">
                      <circle r="1.5" fill="#94A3B8">
                        <animateMotion dur="50s" begin="-35s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-alpha" />
                        </animateMotion>
                      </circle>
                    </g>
                  </g>

                  <!-- Trajectory Plane Beta (Retrograde / Mid Orbit) -->
                  <g class="orbit-plane-beta">
                    <use href="#orbit-curve-beta" stroke="rgba(255, 255, 255, 0.35)" stroke-width="0.75" stroke-dasharray="4 6" />
                    <!-- Monitored Spacecraft Node 2 -->
                    <g filter="url(#node-glow)" class="orbital-node-interactive" data-node-label="PLATFORM // ORBITAL NODE 02 [MID]" tabindex="0">
                      <circle r="3.5" fill="var(--accent-primary)">
                        <animateMotion dur="68s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-beta" />
                        </animateMotion>
                      </circle>
                    </g>
                    <!-- Sparse Conceptual Debris Fragment C -->
                    <g class="orbital-node-interactive" data-node-label="FRAGMENT // CATALOGUED 04C [MONITORED]" tabindex="0" opacity="0.6">
                      <circle r="1.75" fill="#ffffff">
                        <animateMotion dur="68s" begin="-25s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-beta" />
                        </animateMotion>
                      </circle>
                    </g>
                    <!-- Sparse Conceptual Debris Fragment D -->
                    <g class="orbital-node-interactive" data-node-label="FRAGMENT // CATALOGUED 18D [PASSIVE]" tabindex="0" opacity="0.45">
                      <circle r="1.25" fill="#94A3B8">
                        <animateMotion dur="68s" begin="-50s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-beta" />
                        </animateMotion>
                      </circle>
                    </g>
                  </g>

                  <!-- Trajectory Plane Polar (High Inclination) -->
                  <g class="orbit-plane-polar">
                    <use href="#orbit-curve-polar" stroke="rgba(56, 189, 248, 0.45)" stroke-width="1" stroke-dasharray="5 5" />
                    <!-- Monitored Spacecraft Node 3 (Polar Sun-Sync) -->
                    <g filter="url(#node-glow)" class="orbital-node-interactive" data-node-label="PLATFORM // POLAR VECTOR NODE [SSO]" tabindex="0">
                      <circle r="3.5" fill="#ffffff">
                        <animateMotion dur="85s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-polar" />
                        </animateMotion>
                      </circle>
                    </g>
                    <!-- Sparse Conceptual Debris Fragment E -->
                    <g class="orbital-node-interactive" data-node-label="FRAGMENT // CATALOGUED 22E [DE-ORBIT VECTOR]" tabindex="0" opacity="0.7">
                      <circle r="2" fill="var(--accent-primary)">
                        <animateMotion dur="85s" begin="-40s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-polar" />
                        </animateMotion>
                      </circle>
                    </g>
                    <!-- Sparse Conceptual Debris Fragment F -->
                    <g class="orbital-node-interactive" data-node-label="FRAGMENT // CATALOGUED 31F [PASSIVE]" tabindex="0" opacity="0.4">
                      <circle r="1.5" fill="#CBD5E1">
                        <animateMotion dur="85s" begin="-65s" repeatCount="indefinite">
                          <mpath href="#orbit-curve-polar" />
                        </animateMotion>
                      </circle>
                    </g>
                  </g>
                </svg>
              </div>
            </div>

          </div>
        </div>
      </section>
    `;
  }

  init() {
    // Initialize interactive tooltip for orbital nodes
    const tooltip = document.getElementById('env-tooltip');
    const tooltipText = document.getElementById('env-tooltip-text');
    const interactiveNodes = document.querySelectorAll('.orbital-node-interactive');

    if (!tooltip || !tooltipText) return;

    interactiveNodes.forEach(node => {
      const label = node.getAttribute('data-node-label');

      const showTooltip = () => {
        tooltipText.textContent = label || 'NODE // ACTIVE';
        tooltip.classList.add('is-active');
      };

      const hideTooltip = () => {
        tooltip.classList.remove('is-active');
      };

      node.addEventListener('mouseenter', showTooltip);
      node.addEventListener('mouseleave', hideTooltip);
      node.addEventListener('focus', showTooltip);
      node.addEventListener('blur', hideTooltip);
    });
  }
}
