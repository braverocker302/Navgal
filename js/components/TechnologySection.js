/**
 * NAVGAL TechnologySection Component
 * Engineering systems presentation with top schematic and 4-column technology domain cards
 */

export class TechnologySection {
  constructor(config) {
    this.config = config;
  }

  render() {
    return `
      <section class="section section-technology" id="technology" aria-labelledby="technology-heading">
        <!-- Subtle Atmospheric Gradient Bridge -->
        <div class="tech-backdrop-glow" aria-hidden="true"></div>

        <div class="container">
          
          <!-- Top Area: 2-Column Copy & Engineering Schematic -->
          <div class="tech-header-grid">
            
            <!-- Left Copy Column -->
            <div class="tech-copy-col">
              <div class="tech-kicker reveal-on-scroll">
                <span class="brand-dot beacon-pulse"></span>
                <span>02 // ENGINEERING SYSTEMS</span>
              </div>

              <h2 class="tech-headline reveal-on-scroll delay-100" id="technology-heading">
                Modular Aerospace Architectures for Next-Generation Flight
              </h2>

              <p class="tech-intro reveal-on-scroll delay-200">
                NAVGAL focuses on fundamental aerospace subsystems that advance vehicle efficiency, autonomous trajectory guidance, and orbital longevity. Our engineering roadmap integrates high-performance propulsion research with modular space systems designed for scalable deployment.
              </p>
            </div>

            <!-- Right Visual Column: Abstract Engineering Schematic -->
            <div class="tech-visual-col reveal-on-scroll delay-200">
              <div class="engineering-schematic-frame">
                <!-- Corner Metadata Stamps -->
                <div class="visual-corner-tag tag-top-left">ARCH // ENG-SYS-02</div>
                <div class="visual-corner-tag tag-top-right">STAGE // MODULAR</div>
                <div class="visual-corner-tag tag-bottom-left">GRID // CAD-200</div>
                <div class="visual-corner-tag tag-bottom-right">VECTOR // ALIGNED</div>

                <!-- Precision Vector Engineering Schematic -->
                <div class="orbital-svg-container" aria-hidden="true">
                  <svg class="schematic-svg" viewBox="0 0 400 360" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="scan-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="var(--accent-primary)" stop-opacity="0" />
                        <stop offset="50%" stop-color="var(--accent-primary)" stop-opacity="0.35" />
                        <stop offset="100%" stop-color="var(--accent-primary)" stop-opacity="0" />
                      </linearGradient>
                    </defs>

                    <!-- Background Coordinate Grid -->
                    <g opacity="0.12">
                      <line x1="40" y1="60" x2="360" y2="60" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                      <line x1="40" y1="140" x2="360" y2="140" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                      <line x1="40" y1="220" x2="360" y2="220" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                      <line x1="40" y1="300" x2="360" y2="300" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                      <line x1="120" y1="20" x2="120" y2="340" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                      <line x1="200" y1="20" x2="200" y2="340" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                      <line x1="280" y1="20" x2="280" y2="340" stroke="white" stroke-width="0.5" stroke-dasharray="4 4" />
                    </g>

                    <!-- Central Aerospace Vehicle / Architecture Geometry -->
                    <!-- Upper Fairing / Payload Bay -->
                    <path d="M 160 100 L 200 40 L 240 100 Z" stroke="var(--accent-primary)" stroke-width="1.25" opacity="0.8" fill="rgba(56, 189, 248, 0.04)" />
                    <line x1="200" y1="40" x2="200" y2="100" stroke="rgba(255, 255, 255, 0.3)" stroke-width="0.75" stroke-dasharray="2 2" />

                    <!-- Avionics Interstage Ring -->
                    <rect x="155" y="100" width="90" height="24" stroke="rgba(255, 255, 255, 0.4)" stroke-width="1" fill="rgba(8, 11, 17, 0.7)" />
                    <circle cx="200" cy="112" r="4" fill="var(--accent-primary)" opacity="0.9" />
                    <line x1="170" y1="112" x2="230" y2="112" stroke="var(--accent-primary)" stroke-width="0.75" opacity="0.5" />

                    <!-- Main Core Tankage Cylinder -->
                    <rect x="155" y="124" width="90" height="120" stroke="rgba(255, 255, 255, 0.35)" stroke-width="1" fill="rgba(8, 11, 17, 0.5)" />
                    
                    <!-- Internal Bulkheads & Fuel Geometry -->
                    <path d="M 155 160 Q 200 180 245 160" stroke="rgba(56, 189, 248, 0.5)" stroke-width="0.75" stroke-dasharray="3 3" />
                    <path d="M 155 205 Q 200 225 245 205" stroke="rgba(56, 189, 248, 0.5)" stroke-width="0.75" stroke-dasharray="3 3" />

                    <!-- Lower Thrust Structure & Dual Nozzles -->
                    <path d="M 155 244 L 145 270 L 255 270 L 245 244 Z" stroke="rgba(255, 255, 255, 0.4)" stroke-width="1" />
                    
                    <!-- Engine Chamber 1 -->
                    <path d="M 165 270 L 160 305 L 185 305 L 180 270 Z" stroke="var(--accent-primary)" stroke-width="1.2" fill="rgba(56, 189, 248, 0.08)" />
                    <!-- Engine Chamber 2 -->
                    <path d="M 220 270 L 215 305 L 240 305 L 235 270 Z" stroke="var(--accent-primary)" stroke-width="1.2" fill="rgba(56, 189, 248, 0.08)" />

                    <!-- Vector Exhaust Expansion Cones (Fine Dashed Lines) -->
                    <line x1="160" y1="305" x2="150" y2="335" stroke="rgba(56, 189, 248, 0.35)" stroke-width="0.75" stroke-dasharray="2 3" />
                    <line x1="185" y1="305" x2="195" y2="335" stroke="rgba(56, 189, 248, 0.35)" stroke-width="0.75" stroke-dasharray="2 3" />
                    <line x1="215" y1="305" x2="205" y2="335" stroke="rgba(56, 189, 248, 0.35)" stroke-width="0.75" stroke-dasharray="2 3" />
                    <line x1="240" y1="305" x2="250" y2="335" stroke="rgba(56, 189, 248, 0.35)" stroke-width="0.75" stroke-dasharray="2 3" />

                    <!-- Outer Telemetry Coordinate Reticle -->
                    <g class="schematic-reticle" opacity="0.35">
                      <circle cx="200" cy="140" r="110" stroke="var(--accent-primary)" stroke-width="0.75" stroke-dasharray="4 14" />
                      <line x1="200" y1="20" x2="200" y2="30" stroke="var(--accent-primary)" stroke-width="1" />
                      <line x1="200" y1="250" x2="200" y2="260" stroke="var(--accent-primary)" stroke-width="1" />
                      <line x1="80" y1="140" x2="90" y2="140" stroke="var(--accent-primary)" stroke-width="1" />
                      <line x1="310" y1="140" x2="320" y2="140" stroke="var(--accent-primary)" stroke-width="1" />
                    </g>

                    <!-- Slow Scanning Line Across Schematic -->
                    <g class="schematic-scan-line">
                      <rect x="60" y="50" width="280" height="8" fill="url(#scan-grad)" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

          </div>

          <!-- Bottom Area: 4 Technology Domain Cards -->
          <div class="tech-domains-grid">
            
            <!-- Domain 1: Propulsion -->
            <div class="tech-card reveal-on-scroll delay-100">
              <div>
                <div class="tech-card-header">
                  <span class="tech-card-index">01</span>
                  <span class="tech-card-badge">DEVELOPMENT FOCUS</span>
                </div>
                <div class="tech-card-body">
                  <h3 class="tech-card-title">Propulsion</h3>
                  <p class="tech-card-desc">
                    Researching high-efficiency propulsion cycles, energetic thrust dynamics, and modular engine architectures engineered for next-generation flight envelopes.
                  </p>
                </div>
              </div>
              <div class="tech-card-footer">
                <div class="tech-card-vector" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M 12 10 L 20 28 L 28 10 Z" />
                    <line x1="20" y1="28" x2="20" y2="36" stroke-dasharray="2 2" />
                    <path d="M 8 10 Q 20 6 32 10" />
                  </svg>
                </div>
                <span class="tech-card-indicator">
                  <span>SUBSYSTEM</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </span>
              </div>
            </div>

            <!-- Domain 2: Flight Systems -->
            <div class="tech-card reveal-on-scroll delay-200">
              <div>
                <div class="tech-card-header">
                  <span class="tech-card-index">02</span>
                  <span class="tech-card-badge">RESEARCH AREA</span>
                </div>
                <div class="tech-card-body">
                  <h3 class="tech-card-title">Flight Systems</h3>
                  <p class="tech-card-desc">
                    Developing autonomous guidance algorithms, multi-sensor avionics suites, and real-time trajectory optimization for atmospheric and orbital transitions.
                  </p>
                </div>
              </div>
              <div class="tech-card-footer">
                <div class="tech-card-vector" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="20" cy="20" r="14" stroke-dasharray="3 3" />
                    <line x1="20" y1="4" x2="20" y2="36" />
                    <line x1="4" y1="20" x2="36" y2="20" />
                    <circle cx="20" cy="20" r="3" fill="currentColor" />
                  </svg>
                </div>
                <span class="tech-card-indicator">
                  <span>AVIONICS</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </span>
              </div>
            </div>

            <!-- Domain 3: Orbital Systems -->
            <div class="tech-card reveal-on-scroll delay-300">
              <div>
                <div class="tech-card-header">
                  <span class="tech-card-index">03</span>
                  <span class="tech-card-badge">DEVELOPMENT FOCUS</span>
                </div>
                <div class="tech-card-body">
                  <h3 class="tech-card-title">Orbital Systems</h3>
                  <p class="tech-card-desc">
                    Engineering modular satellite platforms, orbital maneuvering systems, and payload deployment interfaces for scalable space operations.
                  </p>
                </div>
              </div>
              <div class="tech-card-footer">
                <div class="tech-card-vector" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="14" y="14" width="12" height="12" />
                    <line x1="6" y1="20" x2="14" y2="20" />
                    <line x1="26" y1="20" x2="34" y2="20" />
                    <rect x="4" y="16" width="6" height="8" stroke-dasharray="2 2" />
                    <rect x="30" y="16" width="6" height="8" stroke-dasharray="2 2" />
                  </svg>
                </div>
                <span class="tech-card-indicator">
                  <span>PLATFORM</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </span>
              </div>
            </div>

            <!-- Domain 4: Space Sustainability -->
            <div class="tech-card reveal-on-scroll delay-400">
              <div>
                <div class="tech-card-header">
                  <span class="tech-card-index">04</span>
                  <span class="tech-card-badge">RESEARCH AREA</span>
                </div>
                <div class="tech-card-body">
                  <h3 class="tech-card-title">Space Sustainability</h3>
                  <p class="tech-card-desc">
                    Designing proactive orbital debris mitigation architectures, controlled de-orbit mechanisms, and long-term space environment stewardship protocols.
                  </p>
                </div>
              </div>
              <div class="tech-card-footer">
                <div class="tech-card-vector" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">
                    <ellipse cx="20" cy="20" rx="15" ry="7" transform="rotate(-30 20 20)" stroke-dasharray="3 3" />
                    <circle cx="20" cy="20" r="6" />
                    <path d="M 20 8 A 12 12 0 0 1 32 20" stroke-width="2" />
                  </svg>
                </div>
                <span class="tech-card-indicator">
                  <span>STEWARDSHIP</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>
    `;
  }

  init() {}
}
