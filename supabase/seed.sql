-- ==============================================================================
-- NAVGAL AEROSPACE — OFFICIAL INITIAL SEED DATA
-- ==============================================================================

-- 1. Site Settings
INSERT INTO public.site_settings (id, company_name, tagline, logo_url, favicon_url, contact_email, phone, address, social_links, footer_text, copyright)
VALUES (
  'global',
  'Navgal Aerospace',
  'Pioneering Next-Generation In-Space Propulsion & Orbital Architecture',
  '/assets/branding/Primary Logo.png',
  '/favicon.ico',
  'contact@navgalaerospace.com',
  '+91 98765 43210',
  'Navgal Aerospace Systems, Tamil Nadu, India',
  '{"linkedin": "https://www.linkedin.com/company/navgal-aerospace/", "instagram": "https://www.instagram.com/navgal_aero/", "youtube": "", "twitter": "https://twitter.com/navgalaero", "github": "https://github.com/braverocker302/Navgal"}'::jsonb,
  'Engineering advanced in-space propulsion, dual-fuel architectures, and orbital sustainability platforms for interplanetary missions.',
  '© 2026 Navgal Aerospace Systems. All rights reserved.'
) ON CONFLICT (id) DO UPDATE SET updated_at = NOW();

-- 2. Hero Section
INSERT INTO public.hero (id, eyebrow, title, highlight_word, description, primary_cta_text, primary_cta_url, secondary_cta_text, secondary_cta_url, image_url, video_url, logo_reveal_video_url, telemetry_badge, telemetry_status, is_active)
VALUES (
  'hero_main',
  'AEROSPACE ENGINEERING // ORBITAL & PROPULSION SYSTEMS',
  'Pioneering Next-Generation Orbital Architecture',
  'Orbital Architecture',
  'Engineering advanced dual-fuel propulsion, high-cadence launch systems, and orbital sustainability platforms for interplanetary space operations.',
  'Explore Navgal',
  '#about',
  'Explore the NAV Program',
  '#nav-program',
  '/assets/rockets/navgal-rocket-transparent.png',
  '/assets/videos/navgal-hero.mp4',
  '/assets/branding/Logo Video.mp4',
  'NAV-01: LAUNCHING SOON',
  'TELEMETRY STATUS: NOMINAL',
  TRUE
) ON CONFLICT (id) DO UPDATE SET updated_at = NOW();

-- 3. Mission & Vision
INSERT INTO public.missions (id, mission_text, vision_text)
VALUES (
  'mission_vision',
  'Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability.',
  'To redefine in-space propulsion and orbital logistics through breakthrough propulsion engineering.'
) ON CONFLICT (id) DO UPDATE SET updated_at = NOW();

-- 4. About Section
INSERT INTO public.about (id, title, description, philosophy, why_navgal, long_term_direction)
VALUES (
  'about_main',
  'Engineering the Future of Deep Space Logistics',
  'Navgal Aerospace is an Indian aerospace startup dedicated to developing breakthrough propulsion architectures, scalable launch systems, and orbital sustainability platforms.',
  'We believe in rapid iterative hardware engineering, high-fidelity computational fluid dynamics, and rigorous empirical ground qualification.',
  'As orbital congestion increases and deep-space missions scale, agile in-space propulsion and debris management become mission-critical infrastructure.',
  'Progressing from suborbital qualification (NAV-1) to two-stage orbital delivery vehicles and autonomous rendezvous tugs.'
) ON CONFLICT (id) DO UPDATE SET updated_at = NOW();

-- 5. NAV Program (NAV-1, NAV-2, NAV-3)
INSERT INTO public.nav_programs (slug, name, vehicle_type, description, status, status_label, hero_image, mission_objective, development_info, next_milestone, specs, progress_propulsion, progress_systems, progress_avionics, is_featured, status_visibility, display_order)
VALUES 
(
  'nav-1',
  'NAV-1',
  'Suborbital Sounding Rocket',
  'Our flagship suborbital vehicle designed for rapid atmospheric qualification, microgravity testing, and dual-fuel propulsion benchmarking.',
  'LAUNCHING SOON',
  'LAUNCHING SOON',
  '/assets/rockets/navgal-rocket-transparent.png',
  'Suborbital qualification and propulsion flight validation.',
  'Flight-ready airframe assembly, ground telemetry checkout completed, static fire integration in progress.',
  'Integrated Flight Readiness Review',
  '{"apogee": "120 km", "payload_capacity": "15 kg", "propellant": "Dual-Fuel Hybrid", "length": "4.2 m", "diameter": "0.35 m"}'::jsonb,
  92, 88, 95, TRUE, 'PUBLISHED', 1
),
(
  'nav-2',
  'NAV-2',
  'Two-Stage Orbital Launch Vehicle',
  'Medium-payload orbital launch vehicle engineered for dedicated small satellite constellations and responsive low Earth orbit insertion.',
  'IN DEVELOPMENT',
  'IN DEVELOPMENT',
  '/assets/rockets/navgal-rocket-transparent.png',
  'Dedicated small satellite orbital delivery.',
  'First-stage propulsion cluster CFD complete, tankage composite winding optimization underway.',
  'Subscale Injector Hot-Fire Test',
  '{"target_orbit": "500 km SSO", "payload_capacity": "150 kg", "stages": "2 Stages", "propellant": "LOX / Kerosene Dual-Mode"}'::jsonb,
  58, 50, 62, TRUE, 'PUBLISHED', 2
),
(
  'nav-3',
  'NAV-3',
  'In-Space Propulsion & Orbital Tug',
  'Next-generation autonomous orbital mobility platform equipped for rendezvous, proximity operations, and orbital sustainability missions.',
  'R&D IN PROGRESS',
  'R&D IN PROGRESS',
  '/assets/rockets/navgal-rocket-transparent.png',
  'In-space maneuverability and active space debris mitigation.',
  'Autonomous rendezvous algorithms simulation and dual-mode thruster architecture modeling.',
  'Hardware-in-the-Loop Simulation',
  '{"delta_v": "> 1200 m/s", "docking": "Autonomous Proximity", "mission_life": "3+ Years"}'::jsonb,
  35, 25, 40, TRUE, 'PUBLISHED', 3
) ON CONFLICT (slug) DO UPDATE SET updated_at = NOW();

-- 6. Technology Cards
INSERT INTO public.technologies (name, short_description, detailed_description, icon_name, category, status, display_order)
VALUES
(
  'Advanced Dual-Fuel Propulsion',
  'High-performance propulsion systems combining high specific impulse with rapid throttle responsiveness.',
  'Proprietary injector geometry and combustion chamber acoustic dampening engineered for maximum Isp across varying atmospheric density layers.',
  'Flame',
  'Propulsion',
  'PUBLISHED',
  1
),
(
  'Onboard Resource Generation',
  'Integrated power and resource recycling for extended in-space operational longevity.',
  'Closed-loop pressure regulation and auxiliary power units minimizing parasitic mass for deep space payloads.',
  'Cpu',
  'Orbital Systems',
  'PUBLISHED',
  2
),
(
  'Autonomous Flight Avionics',
  'Radiation-tolerant real-time compute running Kalman-filtered navigation algorithms.',
  'Tri-redundant IMU integration and low-latency telemetry bus providing nanosecond-precision guidance during dynamic flight regimes.',
  'Compass',
  'Avionics',
  'PUBLISHED',
  3
),
(
  'Guided Recovery & Parachute Systems',
  'Steerable descent architecture ensuring safe recovery and hardware reusability.',
  'High-altitude drogue deployment and reefed main canopy sequence optimized for controlled ocean/terrestrial recovery.',
  'ShieldCheck',
  'Recovery',
  'PUBLISHED',
  4
);

-- 7. Research & Development (R&D)
INSERT INTO public.research (research_area, description, technical_category, status_tag, status, display_order)
VALUES
(
  'Subscale Dual-Fuel Hot Fire',
  'Empirical validation of regenerative cooling jackets and chamber heat flux under sustained firing regimes.',
  'Propulsion',
  'DEVELOPMENT',
  'PUBLISHED',
  1
),
(
  'Aero-Thermal Computational Modeling',
  'Mach 3.5+ boundary layer transition analysis and fin-body vortex interaction modeling.',
  'Aerodynamics',
  'RESEARCH',
  'PUBLISHED',
  2
),
(
  'Non-Cooperative Target Docking Algorithms',
  'Computer vision and LiDAR relative navigation for autonomous orbital debris rendezvous.',
  'Guidance & Navigation',
  'PROTOTYPE',
  'PUBLISHED',
  3
);

-- 8. Orbital Sustainability
INSERT INTO public.orbital_sustainability (id, title, description, long_term_vision, status)
VALUES (
  'orbital_main',
  'Preserving Orbital Ecosystems for Generations',
  'Navgal Aerospace actively develops tracking algorithms and in-space mobility solutions designed to prevent orbital collision cascades and clear critical low Earth orbits.',
  'Autonomous space-debris collection and removal as a cornerstone of future orbital logistics.',
  'PUBLISHED'
) ON CONFLICT (id) DO UPDATE SET updated_at = NOW();

-- 9. Mission Control
INSERT INTO public.mission_control (id, current_mission, current_objective, nav1_status, nav2_status, nav3_status, propulsion_status, avionics_status, telemetry_status, recovery_status, next_milestone, target_launch_date)
VALUES (
  'mission_control_main',
  'NAV-01 Suborbital Flight Qualification',
  'Propulsion burn duration verification and suborbital atmospheric telemetry loop.',
  'LAUNCHING SOON',
  'IN DEVELOPMENT',
  'R&D IN PROGRESS',
  'QUALIFIED',
  'TESTING',
  'NOMINAL',
  'ARMED',
  'Integrated Flight Readiness Review',
  '2026-10-15T09:00:00Z'
) ON CONFLICT (id) DO UPDATE SET updated_at = NOW();

-- 10. Education Programs
INSERT INTO public.education_programs (name, description, cta_text, link_url, status, display_order)
VALUES
(
  'Rocket Engineering Workshops',
  'Hands-on technical workshops covering solid/hybrid propulsion, aerodynamics, and telemetry telemetry integration for university students.',
  'Register for Workshop',
  '#contact',
  'PUBLISHED',
  1
),
(
  'DIY Aerodynamic & Model Rocket Kits',
  'Comprehensive educational rocketry kits enabling experiential STEM learning with safety-certified components.',
  'Explore Kits',
  '#contact',
  'PUBLISHED',
  2
),
(
  'Aerospace Mentorship & Consulting',
  'Direct guidance from Navgal engineers for student teams and emerging aerospace innovators.',
  'Request Mentorship',
  '#contact',
  'PUBLISHED',
  3
);

-- 11. Projects
INSERT INTO public.projects (name, slug, short_description, full_description, problem, solution, technology, status_badge, date, is_featured, status, display_order)
VALUES
(
  'NAV-01 Sounding Rocket Mission',
  'nav-01-sounding-rocket',
  'Suborbital testbed vehicle for propulsion qualification and atmospheric sensor payload testing.',
  'NAV-01 serves as the foundational proving ground for Navgal’s propulsion architecture, composite structure manufacturing, and telemetry transmission.',
  'Need for cost-effective suborbital access to validate novel aerospace hardware.',
  'A lightweight, high-reliability dual-fuel sounding rocket platform.',
  'Proprietary hybrid propulsion, composite carbon overwrapped pressure vessels, CAN-bus avionics.',
  'LAUNCHING SOON',
  '2026',
  TRUE,
  'PUBLISHED',
  1
),
(
  'Orbital Debris Tracking Simulation',
  'orbital-debris-tracking',
  'High-precision orbital propagation simulation modeling collision risks and optimal rendezvous burns.',
  'Simulating orbital rendezvous dynamics under perturbed low Earth orbit gravity fields.',
  'Rapid accumulation of small uncataloged debris posing collision threats to satellites.',
  'Algorithm suite computing minimum-fuel deorbit intercept vectors.',
  'Orbital mechanics solvers, SGP4/SDP4 propagation, LiDAR relative navigation.',
  'ACTIVE',
  '2026',
  TRUE,
  'PUBLISHED',
  2
);

-- 12. Team Members (The 8 official members)
INSERT INTO public.team_members (name, role, department, photo_url, display_order, status)
VALUES
('Cheyon K Vijayakumar', 'Founder & CEO', 'Leadership', NULL, 1, 'PUBLISHED'),
('Aathil Ahamed A', 'Co-Founder', 'Leadership', '/assets/team/Aathil.png', 2, 'PUBLISHED'),
('Maha Vidya Sri L', 'Technical Lead', 'Engineering', '/assets/team/Maha Vidya Sri.jpeg', 3, 'PUBLISHED'),
('Deepa R', 'Project Lead', 'Engineering', NULL, 4, 'PUBLISHED'),
('Anisankar S', 'Technical Team', 'Engineering', NULL, 5, 'PUBLISHED'),
('Arisha Singhvi', 'Technical Team', 'Engineering', NULL, 6, 'PUBLISHED'),
('Kamalesh', 'Marketing Team', 'Growth', NULL, 7, 'PUBLISHED'),
('Dharun V', 'Marketing Team', 'Growth', NULL, 8, 'PUBLISHED');

-- 13. News & Announcements
INSERT INTO public.news_posts (title, slug, excerpt, content, category, author, published_date, is_featured, status)
VALUES
(
  'Navgal Aerospace Completes Ground Propellant Feed Qualification',
  'propellant-feed-qualification',
  'Successful multi-cycle fluid flow and high-pressure manifold qualification tests completed at the propulsion test stand.',
  'Navgal Aerospace has completed the cold flow and pressure checkout tests for the NAV-1 propulsion feed system. The milestone verifies line pressure regulation, cryogenic valve seals, and telemetry feedback under operating pressures.',
  'Milestone',
  'Navgal Engineering Team',
  '2026-08-10',
  TRUE,
  'PUBLISHED'
),
(
  'NAV-01 Suborbital Flight Campaign Enters Final Integration',
  'nav01-final-integration',
  'Integration of avionics bay, telemetry transponders, and stage separation mechanisms ahead of launch.',
  'The engineering team has begun final assembly and environmental testing of the NAV-01 sounding rocket airframe. Avionics flight computers and emergency recovery deployers have cleared pre-flight bench tests.',
  'Press Release',
  'Navgal Media',
  '2026-08-01',
  TRUE,
  'PUBLISHED'
);

-- 14. Gallery Items
INSERT INTO public.gallery_items (title, type, category, src, aspect, description, display_order, status)
VALUES
(
  'Propulsion & Vehicle Ground Test',
  'video',
  'Testing',
  '/assets/gallery/video-1.mp4',
  'wide',
  'Subscale engine integration and ignition checkout operations.',
  1,
  'PUBLISHED'
),
(
  'NAV-01 Sounding Rocket',
  'image',
  'Rockets',
  '/assets/rockets/navgal-rocket-transparent.png',
  'tall',
  'Primary visual representation of the NAV-01 aerospace vehicle.',
  2,
  'PUBLISHED'
),
(
  'Structural & Component Qualification',
  'video',
  'Testing',
  '/assets/gallery/video-2.mp4',
  'wide',
  'High-pressure mechanical verification and flight assembly alignment.',
  3,
  'PUBLISHED'
),
(
  'Avionics & Telemetry Verification',
  'video',
  'Engineering',
  '/assets/gallery/video-3.mp4',
  'wide',
  'Onboard computer telemetry loop and sensor payload benchmarking.',
  4,
  'PUBLISHED'
);

-- 15. Careers
INSERT INTO public.careers (title, department, location, type, experience, description, requirements, status, display_order)
VALUES
(
  'Propulsion Design Engineer',
  'Engineering',
  'Tamil Nadu, India',
  'Full-Time',
  '2+ Years',
  'Lead the design, CFD modeling, and test firing of dual-fuel rocket combustion chambers and injectors.',
  '["Degree in Aerospace/Mechanical Engineering", "Experience with CAD (SolidWorks/NX) & CFD", "Hands-on test stand experience"]'::jsonb,
  'PUBLISHED',
  1
),
(
  'Avionics & Flight Software Engineer',
  'Engineering',
  'Tamil Nadu / Hybrid',
  'Full-Time',
  '1+ Years',
  'Develop real-time embedded flight software for navigation, telemetry streaming, and recovery staging.',
  '["Proficiency in C/C++, Embedded Linux/RTOS", "Knowledge of IMU, GPS, CAN, SPI, UART protocols", "Experience with hardware-in-the-loop simulation"]'::jsonb,
  'PUBLISHED',
  2
);
