import { FullCmsDataset } from "@/types/cms";

export const INITIAL_CMS_SEED: FullCmsDataset = {
  site_settings: {
    id: "global",
    company_name: "Navgal Aerospace",
    tagline: "Pioneering Next-Generation In-Space Propulsion & Orbital Architecture",
    logo_url: "/assets/branding/Primary Logo.png",
    favicon_url: "/favicon.ico",
    contact_email: "contact@navgalaerospace.com",
    phone: "+91 98765 43210",
    address: "Navgal Aerospace Systems, Tamil Nadu, India",
    social_links: {
      linkedin: "https://www.linkedin.com/company/navgal-aerospace/",
      instagram: "https://www.instagram.com/navgal_aero/",
      youtube: "",
      twitter: "https://twitter.com/navgalaero",
      github: "https://github.com/braverocker302/Navgal",
    },
    navbar_items: [
      { label: "Mission", href: "#mission" },
      { label: "About", href: "#about" },
      { label: "NAV Program", href: "#nav-program" },
      { label: "Technology", href: "#technology" },
      { label: "R&D", href: "#research" },
      { label: "Orbital", href: "#orbital" },
      { label: "Mission Control", href: "#mission-control" },
      { label: "Team", href: "#team" },
      { label: "Projects", href: "#projects" },
      { label: "News", href: "#news" },
      { label: "Gallery", href: "#gallery" },
      { label: "Careers", href: "#careers" },
      { label: "Contact", href: "#contact" },
    ],
    footer_text:
      "Engineering advanced in-space propulsion, dual-fuel architectures, and orbital sustainability platforms for interplanetary missions.",
    copyright: "© 2026 Navgal Aerospace Systems. All rights reserved.",
    seo: {
      title: "Navgal Aerospace | Next-Gen Propulsion & Orbital Systems",
      description:
        "Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability.",
      og_image: "/assets/branding/Primary Logo.png",
    },
  },
  hero: {
    id: "hero_main",
    eyebrow: "AEROSPACE ENGINEERING // ORBITAL & PROPULSION SYSTEMS",
    title: "Pioneering Next-Generation Orbital Architecture",
    highlight_word: "Orbital Architecture",
    description:
      "Engineering advanced dual-fuel propulsion, high-cadence launch systems, and orbital sustainability platforms for interplanetary space operations.",
    primary_cta_text: "Explore Navgal",
    primary_cta_url: "#about",
    secondary_cta_text: "Explore the NAV Program",
    secondary_cta_url: "#nav-program",
    image_url: "/assets/rockets/navgal-rocket-transparent.png",
    video_url: "/assets/videos/navgal-hero.mp4",
    logo_reveal_video_url: "/assets/branding/Logo Video.mp4",
    telemetry_badge: "NAV-01: LAUNCHING SOON",
    telemetry_status: "DEVELOPMENT STATUS: NOMINAL",
    is_active: true,
  },
  missions: {
    id: "mission_vision",
    mission_text:
      "Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability.",
    vision_text:
      "To redefine in-space propulsion and orbital logistics through breakthrough propulsion engineering.",
    core_values: [
      {
        title: "Propulsion Innovation",
        desc: "Dual-fuel high efficiency cycles designed for deep space missions.",
      },
      {
        title: "Orbital Sustainability",
        desc: "Active debris management and in-orbit resource infrastructure.",
      },
      {
        title: "Cost Efficiency",
        desc: "Breakthrough economics for small-to-medium payload deployment.",
      },
    ],
  },
  about: {
    id: "about_main",
    title: "Engineering the Future of Deep Space Logistics",
    description:
      "Navgal Aerospace is an Indian aerospace startup dedicated to developing breakthrough propulsion architectures, scalable launch systems, and orbital sustainability platforms.",
    philosophy:
      "We believe in rapid iterative hardware engineering, high-fidelity computational fluid dynamics, and rigorous empirical ground qualification.",
    why_navgal:
      "As orbital congestion increases and deep-space missions scale, agile in-space propulsion and debris management become mission-critical infrastructure.",
    long_term_direction:
      "Progressing from suborbital qualification (NAV-1) to two-stage orbital delivery vehicles and autonomous rendezvous tugs.",
    images: ["/assets/gallery/test-stand.jpg"],
    cta_text: "Learn About Our Technologies",
    cta_url: "#technology",
  },
  nav_programs: [
    {
      slug: "nav-1",
      name: "NAV-1",
      vehicle_type: "Suborbital Sounding Rocket",
      description:
        "Our flagship suborbital vehicle designed for rapid atmospheric qualification, microgravity testing, and dual-fuel propulsion benchmarking.",
      status: "LAUNCHING SOON",
      status_label: "LAUNCHING SOON",
      hero_image: "/assets/rockets/navgal-rocket-transparent.png",
      gallery_images: [],
      mission_objective: "Suborbital qualification and propulsion flight validation.",
      development_info:
        "Flight-ready airframe assembly, ground telemetry checkout completed, static fire integration in progress.",
      next_milestone: "Integrated Flight Readiness Review",
      specs: {
        Apogee: "120 km",
        "Payload Capacity": "15 kg",
        Propellant: "Dual-Fuel Hybrid",
        Length: "4.2 m",
        Diameter: "0.35 m",
      },
      progress_propulsion: 92,
      progress_systems: 88,
      progress_avionics: 95,
      is_featured: true,
      status_visibility: "PUBLISHED",
      display_order: 1,
    },
    {
      slug: "nav-2",
      name: "NAV-2",
      vehicle_type: "Two-Stage Orbital Launch Vehicle",
      description:
        "Medium-payload orbital launch vehicle engineered for dedicated small satellite constellations and responsive low Earth orbit insertion.",
      status: "IN DEVELOPMENT",
      status_label: "IN DEVELOPMENT",
      hero_image: "/assets/rockets/navgal-rocket-transparent.png",
      gallery_images: [],
      mission_objective: "Dedicated small satellite orbital delivery.",
      development_info:
        "First-stage propulsion cluster CFD complete, tankage composite winding optimization underway.",
      next_milestone: "Subscale Injector Hot-Fire Test",
      specs: {
        "Target Orbit": "500 km SSO",
        "Payload Capacity": "150 kg",
        Stages: "2 Stages",
        Propellant: "LOX / Kerosene Dual-Mode",
      },
      progress_propulsion: 58,
      progress_systems: 50,
      progress_avionics: 62,
      is_featured: true,
      status_visibility: "PUBLISHED",
      display_order: 2,
    },
    {
      slug: "nav-3",
      name: "NAV-3",
      vehicle_type: "In-Space Propulsion & Orbital Tug",
      description:
        "Next-generation autonomous orbital mobility platform equipped for rendezvous, proximity operations, and orbital sustainability missions.",
      status: "R&D IN PROGRESS",
      status_label: "R&D IN PROGRESS",
      hero_image: "/assets/rockets/navgal-rocket-transparent.png",
      gallery_images: [],
      mission_objective: "In-space maneuverability and active space debris mitigation.",
      development_info:
        "Autonomous rendezvous algorithms simulation and dual-mode thruster architecture modeling.",
      next_milestone: "Hardware-in-the-Loop Simulation",
      specs: {
        "Delta-V": "> 1200 m/s",
        Docking: "Autonomous Proximity",
        "Mission Life": "3+ Years",
      },
      progress_propulsion: 35,
      progress_systems: 25,
      progress_avionics: 40,
      is_featured: true,
      status_visibility: "PUBLISHED",
      display_order: 3,
    },
  ],
  technologies: [
    {
      name: "Advanced Dual-Fuel Propulsion",
      short_description:
        "High-performance propulsion systems combining high specific impulse with rapid throttle responsiveness.",
      detailed_description:
        "Proprietary injector geometry and combustion chamber acoustic dampening engineered for maximum Isp across varying atmospheric density layers.",
      icon_name: "Flame",
      category: "Propulsion",
      status: "PUBLISHED",
      display_order: 1,
    },
    {
      name: "Onboard Resource Generation",
      short_description:
        "Integrated power and resource recycling for extended in-space operational longevity.",
      detailed_description:
        "Closed-loop pressure regulation and auxiliary power units minimizing parasitic mass for deep space payloads.",
      icon_name: "Cpu",
      category: "Orbital Systems",
      status: "PUBLISHED",
      display_order: 2,
    },
    {
      name: "Autonomous Flight Avionics",
      short_description:
        "Radiation-tolerant real-time compute running Kalman-filtered navigation algorithms.",
      detailed_description:
        "Tri-redundant IMU integration and low-latency telemetry bus providing nanosecond-precision guidance during dynamic flight regimes.",
      icon_name: "Compass",
      category: "Avionics",
      status: "PUBLISHED",
      display_order: 3,
    },
    {
      name: "Guided Recovery & Parachute Systems",
      short_description:
        "Steerable descent architecture ensuring safe recovery and hardware reusability.",
      detailed_description:
        "High-altitude drogue deployment and reefed main canopy sequence optimized for controlled ocean/terrestrial recovery.",
      icon_name: "ShieldCheck",
      category: "Recovery",
      status: "PUBLISHED",
      display_order: 4,
    },
  ],
  research: [
    {
      research_area: "Subscale Dual-Fuel Hot Fire",
      description:
        "Empirical validation of regenerative cooling jackets and chamber heat flux under sustained firing regimes.",
      technical_category: "Propulsion",
      status_tag: "DEVELOPMENT",
      status: "PUBLISHED",
      display_order: 1,
    },
    {
      research_area: "Aero-Thermal Computational Modeling",
      description:
        "Mach 3.5+ boundary layer transition analysis and fin-body vortex interaction modeling.",
      technical_category: "Aerodynamics",
      status_tag: "RESEARCH",
      status: "PUBLISHED",
      display_order: 2,
    },
    {
      research_area: "Non-Cooperative Target Docking Algorithms",
      description:
        "Computer vision and LiDAR relative navigation for autonomous orbital debris rendezvous.",
      technical_category: "Guidance & Navigation",
      status_tag: "PROTOTYPE",
      status: "PUBLISHED",
      display_order: 3,
    },
  ],
  orbital_sustainability: {
    id: "orbital_main",
    title: "Preserving Orbital Ecosystems for Generations",
    description:
      "Navgal Aerospace actively develops tracking algorithms and in-space mobility solutions designed to prevent orbital collision cascades and clear critical low Earth orbits.",
    long_term_vision:
      "Autonomous space-debris collection and removal as a cornerstone of future orbital logistics.",
    status: "PUBLISHED",
  },
  mission_control: {
    id: "mission_control_main",
    current_mission: "NAV-01 Suborbital Flight Qualification",
    current_objective:
      "Propulsion burn duration verification and suborbital atmospheric telemetry loop.",
    nav1_status: "LAUNCHING SOON",
    nav2_status: "IN DEVELOPMENT",
    nav3_status: "R&D IN PROGRESS",
    propulsion_status: "QUALIFIED",
    avionics_status: "TESTING",
    telemetry_status: "NOMINAL",
    recovery_status: "ARMED",
    next_milestone: "Integrated Flight Readiness Review",
    target_launch_date: "2026-10-15T09:00:00Z",
  },
  education_programs: [
    {
      name: "Rocket Engineering Workshops",
      description:
        "Hands-on technical workshops covering solid/hybrid propulsion, aerodynamics, and telemetry integration for university students.",
      cta_text: "Register for Workshop",
      link_url: "#contact",
      status: "PUBLISHED",
      display_order: 1,
    },
    {
      name: "DIY Aerodynamic & Model Rocket Kits",
      description:
        "Comprehensive educational rocketry kits enabling experiential STEM learning with safety-certified components.",
      cta_text: "Explore Kits",
      link_url: "#contact",
      status: "PUBLISHED",
      display_order: 2,
    },
    {
      name: "Aerospace Mentorship & Consulting",
      description:
        "Direct guidance from Navgal engineers for student teams and emerging aerospace innovators.",
      cta_text: "Request Mentorship",
      link_url: "#contact",
      status: "PUBLISHED",
      display_order: 3,
    },
  ],
  projects: [
    {
      name: "NAV-01 Sounding Rocket Mission",
      slug: "nav-01-sounding-rocket",
      short_description:
        "Suborbital testbed vehicle for propulsion qualification and atmospheric sensor payload testing.",
      full_description:
        "NAV-01 serves as the foundational proving ground for Navgal’s propulsion architecture, composite structure manufacturing, and telemetry transmission.",
      problem: "Need for cost-effective suborbital access to validate novel aerospace hardware.",
      solution: "A lightweight, high-reliability dual-fuel sounding rocket platform.",
      technology:
        "Proprietary hybrid propulsion, composite carbon overwrapped pressure vessels, CAN-bus avionics.",
      status_badge: "LAUNCHING SOON",
      images: [],
      videos: [],
      links: [],
      date: "2026",
      is_featured: true,
      status: "PUBLISHED",
      display_order: 1,
    },
    {
      name: "Orbital Debris Tracking Simulation",
      slug: "orbital-debris-tracking",
      short_description:
        "High-precision orbital propagation simulation modeling collision risks and optimal rendezvous burns.",
      full_description:
        "Simulating orbital rendezvous dynamics under perturbed low Earth orbit gravity fields.",
      problem: "Rapid accumulation of small uncataloged debris posing collision threats to satellites.",
      solution: "Algorithm suite computing minimum-fuel deorbit intercept vectors.",
      technology: "Orbital mechanics solvers, SGP4/SDP4 propagation, LiDAR relative navigation.",
      status_badge: "ACTIVE",
      images: [],
      videos: [],
      links: [],
      date: "2026",
      is_featured: true,
      status: "PUBLISHED",
      display_order: 2,
    },
  ],
  team_members: [
    {
      name: "Cheyon K Vijayakumar",
      role: "Founder & CEO",
      department: "Leadership",
      display_order: 1,
      status: "PUBLISHED",
    },
    {
      name: "Aathil Ahamed A",
      role: "Co-Founder",
      department: "Leadership",
      photo_url: "/assets/team/Aathil.png",
      display_order: 2,
      status: "PUBLISHED",
    },
    {
      name: "Maha Vidya Sri L",
      role: "Technical Lead",
      department: "Engineering",
      display_order: 3,
      status: "PUBLISHED",
    },
    {
      name: "Deepa R",
      role: "Project Lead",
      department: "Engineering",
      display_order: 4,
      status: "PUBLISHED",
    },
    {
      name: "Anisankar S",
      role: "Technical Team",
      department: "Engineering",
      display_order: 5,
      status: "PUBLISHED",
    },
    {
      name: "Arisha Singhvi",
      role: "Technical Team",
      department: "Engineering",
      display_order: 6,
      status: "PUBLISHED",
    },
    {
      name: "Kamalesh",
      role: "Marketing Team",
      department: "Growth",
      display_order: 7,
      status: "PUBLISHED",
    },
    {
      name: "Dharun V",
      role: "Marketing Team",
      department: "Growth",
      display_order: 8,
      status: "PUBLISHED",
    },
  ],
  news_posts: [
    {
      title: "Navgal Aerospace Completes Ground Propellant Feed Qualification",
      slug: "propellant-feed-qualification",
      excerpt:
        "Successful multi-cycle fluid flow and high-pressure manifold qualification tests completed at the propulsion test stand.",
      content:
        "Navgal Aerospace has completed the cold flow and pressure checkout tests for the NAV-1 propulsion feed system. The milestone verifies line pressure regulation, cryogenic valve seals, and telemetry feedback under operating pressures.",
      category: "Milestone",
      author: "Navgal Engineering Team",
      published_date: "2026-08-10",
      is_featured: true,
      status: "PUBLISHED",
    },
    {
      title: "NAV-01 Suborbital Flight Campaign Enters Final Integration",
      slug: "nav01-final-integration",
      excerpt:
        "Integration of avionics bay, telemetry transponders, and stage separation mechanisms ahead of launch.",
      content:
        "The engineering team has begun final assembly and environmental testing of the NAV-01 sounding rocket airframe. Avionics flight computers and emergency recovery deployers have cleared pre-flight bench tests.",
      category: "Press Release",
      author: "Navgal Media",
      published_date: "2026-08-01",
      is_featured: true,
      status: "PUBLISHED",
    },
  ],
  gallery_items: [
    {
      title: "Propulsion & Vehicle Ground Test",
      type: "video",
      category: "Testing",
      src: "/assets/gallery/video-1.mp4",
      aspect: "wide",
      description: "Subscale engine integration and ignition checkout operations.",
      display_order: 1,
      status: "PUBLISHED",
    },
    {
      title: "NAV-01 Sounding Rocket",
      type: "image",
      category: "Rockets",
      src: "/assets/rockets/navgal-rocket-transparent.png",
      aspect: "tall",
      description: "Primary visual representation of the NAV-01 aerospace vehicle.",
      display_order: 2,
      status: "PUBLISHED",
    },
    {
      title: "Structural & Component Qualification",
      type: "video",
      category: "Testing",
      src: "/assets/gallery/video-2.mp4",
      aspect: "wide",
      description: "High-pressure mechanical verification and flight assembly alignment.",
      display_order: 3,
      status: "PUBLISHED",
    },
    {
      title: "Avionics & Telemetry Verification",
      type: "video",
      category: "Engineering",
      src: "/assets/gallery/video-3.mp4",
      aspect: "wide",
      description: "Onboard computer telemetry loop and sensor payload benchmarking.",
      display_order: 4,
      status: "PUBLISHED",
    },
  ],
  partners: [
    {
      name: "Aerospace Propulsion Research Consortium",
      type: "Academic",
      description: "Collaborative research on dual-fuel hybrid combustion kinetics.",
      display_order: 1,
      status: "PUBLISHED",
    },
    {
      name: "Orbital Dynamics Simulation Lab",
      type: "Research",
      description: "Joint development of non-cooperative debris rendezvous models.",
      display_order: 2,
      status: "PUBLISHED",
    },
  ],
  careers: [
    {
      title: "Propulsion Design Engineer",
      department: "Engineering",
      location: "Tamil Nadu, India",
      type: "Full-Time",
      experience: "2+ Years",
      description:
        "Lead the design, CFD modeling, and test firing of dual-fuel rocket combustion chambers and injectors.",
      requirements: [
        "Degree in Aerospace/Mechanical Engineering",
        "Experience with CAD (SolidWorks/NX) & CFD",
        "Hands-on test stand experience",
      ],
      status: "PUBLISHED",
      display_order: 1,
    },
    {
      title: "Avionics & Flight Software Engineer",
      department: "Engineering",
      location: "Tamil Nadu / Hybrid",
      type: "Full-Time",
      experience: "1+ Years",
      description:
        "Develop real-time embedded flight software for navigation, telemetry streaming, and recovery staging.",
      requirements: [
        "Proficiency in C/C++, Embedded Linux/RTOS",
        "Knowledge of IMU, GPS, CAN, SPI, UART protocols",
        "Experience with hardware-in-the-loop simulation",
      ],
      status: "PUBLISHED",
      display_order: 2,
    },
  ],
};
