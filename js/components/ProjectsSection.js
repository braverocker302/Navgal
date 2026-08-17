/**
 * NAVGAL ProjectsSection Component
 * Program catalogue featuring large editorial NAV-1 showcase and secondary programs grid
 */

import { ProgramCard } from './ProgramCard.js';

export class ProjectsSection {
  constructor(config) {
    this.config = config;
  }

  render() {
    // 1. Featured Program Visual (NAV-1 Flight Guidance Vector Schematic)
    const nav1VisualSvg = `
      <svg class="vector-schematic-svg" viewBox="0 0 440 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Coordinate Grid Axes -->
        <g opacity="0.15">
          <line x1="20" y1="140" x2="420" y2="140" stroke="white" stroke-width="0.75" stroke-dasharray="4 4" />
          <line x1="220" y1="20" x2="220" y2="260" stroke="white" stroke-width="0.75" stroke-dasharray="4 4" />
          <circle cx="220" cy="140" r="100" stroke="white" stroke-width="0.5" stroke-dasharray="2 4" />
        </g>

        <!-- Navigation Trajectory Vector Arcs -->
        <path d="M 40 220 Q 220 40 400 100" stroke="var(--accent-primary)" stroke-width="1.5" stroke-dasharray="6 3" />
        
        <!-- Flight Telemetry Nodes along Path -->
        <circle cx="120" cy="145" r="4" fill="rgba(8, 11, 17, 0.9)" stroke="var(--accent-primary)" stroke-width="1.5" />
        <circle cx="220" cy="95" r="5" fill="var(--accent-primary)" />
        <circle cx="320" cy="85" r="4" fill="rgba(8, 11, 17, 0.9)" stroke="var(--accent-primary)" stroke-width="1.5" />

        <!-- Attitude Vector Crosshair Reticle -->
        <g transform="translate(220, 95)">
          <circle cx="0" cy="0" r="24" stroke="rgba(255, 255, 255, 0.3)" stroke-width="0.75" stroke-dasharray="2 2" />
          <line x1="-32" y1="0" x2="32" y2="0" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1" />
          <line x1="0" y1="-32" x2="0" y2="32" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1" />
          <!-- Directional Guidance Vector -->
          <line x1="0" y1="0" x2="45" y2="-20" stroke="#ffffff" stroke-width="1.5" />
          <polygon points="45,-20 37,-25 39,-17" fill="#ffffff" />
        </g>

        <!-- Dynamic Signal Trace Line -->
        <path class="signal-path-pulse" d="M 40 240 L 140 240 L 180 200 L 260 200 L 300 240 L 400 240" stroke="var(--accent-primary)" stroke-width="1" />
      </svg>
    `;

    // 2. Secondary Program Visual 1 (Flight Computer Bus Schematic)
    const flightComputerVisualSvg = `
      <svg class="vector-schematic-svg" viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g opacity="0.15">
          <rect x="40" y="30" width="280" height="140" stroke="white" stroke-width="0.75" stroke-dasharray="4 4" />
        </g>

        <!-- Central MCU / Processing Core Unit -->
        <rect x="130" y="65" width="100" height="70" stroke="var(--accent-primary)" stroke-width="1.25" fill="rgba(8, 11, 17, 0.8)" />
        <rect x="145" y="80" width="70" height="40" stroke="rgba(255, 255, 255, 0.3)" stroke-width="0.75" />
        <circle cx="180" cy="100" r="4" fill="var(--accent-primary)" />

        <!-- Sensor Bus Lines & Channels -->
        <line x1="60" y1="80" x2="130" y2="80" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1" stroke-dasharray="3 2" />
        <line x1="60" y1="120" x2="130" y2="120" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1" stroke-dasharray="3 2" />
        <line x1="230" y1="80" x2="300" y2="80" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1" stroke-dasharray="3 2" />
        <line x1="230" y1="120" x2="300" y2="120" stroke="rgba(56, 189, 248, 0.6)" stroke-width="1" stroke-dasharray="3 2" />

        <!-- Channel Port Nodes -->
        <circle cx="60" cy="80" r="3" fill="white" />
        <circle cx="60" cy="120" r="3" fill="white" />
        <circle cx="300" cy="80" r="3" fill="white" />
        <circle cx="300" cy="120" r="3" fill="white" />
      </svg>
    `;

    // 3. Secondary Program Visual 2 (Orbital Sustainability Collision Envelope)
    const sustainabilityVisualSvg = `
      <svg class="vector-schematic-svg" viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Protected Orbital Envelope Ring -->
        <ellipse cx="180" cy="100" rx="130" ry="60" stroke="rgba(255, 255, 255, 0.2)" stroke-width="0.75" stroke-dasharray="4 4" />
        <ellipse cx="180" cy="100" rx="90" ry="40" stroke="var(--accent-primary)" stroke-width="1.25" opacity="0.8" />
        
        <!-- Center Spacecraft / Earth Core -->
        <circle cx="180" cy="100" r="16" fill="rgba(8, 11, 17, 0.9)" stroke="rgba(255, 255, 255, 0.4)" stroke-width="1" />
        <circle cx="180" cy="100" r="3" fill="var(--accent-primary)" />

        <!-- Clean De-orbit Trajectory Arc -->
        <path d="M 270 100 C 270 140, 210 160, 180 160" stroke="#ffffff" stroke-width="1.25" stroke-dasharray="4 2" />
        <polygon points="180,160 188,155 186,165" fill="#ffffff" />
      </svg>
    `;

    return `
      <section class="section section-projects" id="projects" aria-labelledby="projects-heading">
        <!-- Ambient Atmospheric Backdrop Glow -->
        <div class="projects-backdrop-glow" aria-hidden="true"></div>

        <div class="container">
          
          <!-- Section Header -->
          <div class="projects-header">
            <div class="projects-kicker reveal-on-scroll">
              <span class="brand-dot beacon-pulse"></span>
              <span>03 // PROGRAMS</span>
            </div>

            <h2 class="projects-headline reveal-on-scroll delay-100" id="projects-heading">
              Active Aerospace Development Programs & Technology Demonstrators
            </h2>

            <p class="projects-intro reveal-on-scroll delay-200">
              NAVGAL structures its engineering initiatives into dedicated development programs. From autonomous flight systems to modular avionics architectures and orbital stewardship research, each program targets fundamental aerospace capabilities.
            </p>
          </div>

          <!-- Featured Program: NAV-1 -->
          ${ProgramCard.renderFeatured({
            id: 'PRG // NAV-01',
            title: 'NAV-1',
            subtitle: 'Flight Systems & Autonomous Guidance Testbed',
            category: 'FLIGHT SYSTEMS',
            status: 'DEVELOPMENT',
            description: 'An integrated aerospace flight test and guidance program focused on developing sovereign avionics, real-time navigation algorithms, and autonomous control surfaces for atmospheric and suborbital flight envelopes.',
            mediaPlaceholderText: 'PROGRAM VISUALIZATION // AVIONICS ARCHITECTURE',
            mediaSlotHtml: nav1VisualSvg,
            ctaText: 'Explore Program',
            ctaHref: '#projects'
          })}

          <!-- Secondary Programs Grid -->
          <div class="secondary-programs-grid">
            
            <!-- Program 2: Modular Flight Computer -->
            ${ProgramCard.renderSecondary({
              id: 'PRG // FC-CORE',
              title: 'Modular Flight Computer',
              subtitle: 'Fault-Tolerant Avionics Architecture',
              category: 'AVIONICS & CONTROL',
              status: 'DEVELOPMENT',
              description: 'A modular, fault-tolerant aerospace flight computer architecture designed for high-vibration environments, sensor fusion, and real-time state estimation.',
              mediaPlaceholderText: 'PROGRAM VISUALIZATION // AVIONICS BUS',
              mediaSlotHtml: flightComputerVisualSvg,
              ctaText: 'View Program',
              ctaHref: '#projects',
              className: 'delay-100'
            })}

            <!-- Program 3: Space Sustainability Initiative -->
            ${ProgramCard.renderSecondary({
              id: 'PRG // SSI-01',
              title: 'Space Sustainability Initiative',
              subtitle: 'Orbital Debris Tracking & Mitigation Research',
              category: 'ORBITAL STEWARDSHIP',
              status: 'RESEARCH',
              description: 'Research into non-intrusive orbital tracking, collision assessment protocols, and active de-orbit mechanisms to ensure long-term sustainability of congested orbital planes.',
              mediaPlaceholderText: 'PROGRAM VISUALIZATION // ORBITAL MITIGATION',
              mediaSlotHtml: sustainabilityVisualSvg,
              ctaText: 'View Program',
              ctaHref: '#projects',
              className: 'delay-200'
            })}

          </div>

        </div>
      </section>
    `;
  }

  init() {}
}
