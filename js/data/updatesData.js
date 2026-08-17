/**
 * NAVGAL Updates Data Model
 * Data-driven architecture for company dispatches, engineering logs, and development progress.
 */

export const UPDATES_DATA = [
  // 1. Featured Update (Editorial Focus)
  {
    id: 'LOG // 01',
    category: 'ENGINEERING',
    title: 'NAV-1 Flight Guidance & Autonomous Control Testbed',
    excerpt: 'An ongoing technical breakdown of avionics sensor integration, real-time state estimation algorithms, and hardware-in-the-loop simulation testbeds for the NAV-1 flight development program.',
    date: 'SAMPLE // LOG ENTRY',
    status: 'SAMPLE ENTRY',
    isSample: true,
    featured: true,
    image: '',
    video: '',
    href: '#updates',
    placeholderType: 'AVIONICS_TESTBED',
    tag: 'EDITORIAL VISUALIZATION // AVIONICS ARCHITECTURE'
  },

  // 2. Secondary Update 1: Modular Avionics Bus
  {
    id: 'LOG // 02',
    category: 'PROGRAMS',
    title: 'Modular Flight Computer Architecture & Bus Standards',
    excerpt: 'Outlining design parameters for fault-tolerant computing nodes, multi-sensor serial buses, and thermal isolation housings engineered for high-vibration aerospace regimes.',
    date: 'SAMPLE // LOG ENTRY',
    status: 'SAMPLE ENTRY',
    isSample: true,
    featured: false,
    image: '',
    video: '',
    href: '#updates',
    placeholderType: 'BUS_DIAGRAM',
    tag: 'EDITORIAL VISUALIZATION // HARDWARE BUS'
  },

  // 3. Secondary Update 2: Orbital Debris Mitigation Research
  {
    id: 'LOG // 03',
    category: 'RESEARCH',
    title: 'Debris Tracking Algorithms & Collision Risk Analysis',
    excerpt: 'Investigating mathematical modeling for non-intrusive orbital pass prediction and active de-orbit drag augmentation systems in congested low-Earth orbital planes.',
    date: 'SAMPLE // LOG ENTRY',
    status: 'SAMPLE ENTRY',
    isSample: true,
    featured: false,
    image: '',
    video: '',
    href: '#updates',
    placeholderType: 'ORBIT_RESEARCH',
    tag: 'EDITORIAL VISUALIZATION // TRAJECTORY RESEARCH'
  },

  // 4. Secondary Update 3: Propulsion & Energetics Testbed
  {
    id: 'LOG // 04',
    category: 'COMPANY',
    title: 'Core Development Roadmap & Engineering Principles',
    excerpt: 'A foundational overview of NAVGAL’s technical methodology, sovereign technology roadmap, and long-term milestones for orbital logistics architectures.',
    date: 'SAMPLE // LOG ENTRY',
    status: 'SAMPLE ENTRY',
    isSample: true,
    featured: false,
    image: '',
    video: '',
    href: '#updates',
    placeholderType: 'ROADMAP_GRAPHIC',
    tag: 'EDITORIAL VISUALIZATION // ROADMAP OVERVIEW'
  }
];
