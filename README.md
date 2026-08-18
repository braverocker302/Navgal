# Navgal Aerospace — Official Web Platform

Welcome to the official repository for the **Navgal Aerospace** website. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP / ScrollTrigger**, **Lenis Smooth Scroll**, and **Three.js / React Three Fiber**.

Live Production URL: [https://navgal-website.vercel.app](https://navgal-website.vercel.app)

---

## Platform Overview & Sections

The website is engineered with a **dark aerospace aesthetic** (Deep Space Black `#05070B`, Space Navy `#0B1220`, Aerospace Gold `#D6A84F`, Platinum `#D7E0E8`, and Rocket Orange `#D85C32`), high-performance smooth scrolling, interactive media, and subtle scroll-triggered 3D depth.

### Sections Included:

1. **Cinematic Logo Reveal (`LogoReveal.tsx`)**
   - Video intro playback with seamless fade transition into the site.

2. **Hero Section (`Hero.tsx`)**
   - Dynamic typography, live telemetry badges (`NAV-01: LAUNCHING SOON`), and the transparent NAV-1 rocket visual with scroll-driven parallax movement.

3. **Mission & Vision (`MissionVision.tsx`)**
   - Company principles, long-term exploration goals, and vision for sustainable space access.

4. **About Navgal (`About.tsx`)**
   - Mission statement, core aerospace values, engineering metrics, and company overview.

5. **NAV Rocket Program (`NavProgram.tsx`)**
   - Interactive vehicle showcase featuring **NAV-1** (Sounding Rocket), **NAV-2**, and **NAV-3** (Orbital Launch Vehicle) with technical telemetry, stage breakdowns, and performance specs.

6. **Research & Development (`Research.tsx`)**
   - R&D roadmaps, subscale testing, computational fluid dynamics (CFD), and test firing data.

7. **Orbital Sustainability (`OrbitalSustainability.tsx`)**
   - Long-term initiatives for space debris tracking, proximity rendezvous dynamics, and controlled deorbiting with scroll-drawing orbital trajectory graphics.

8. **Mission Control (`MissionControl.tsx`)**
   - Operational readiness and vehicle development metrics.

9. **Education & Outreach (`Education.tsx`)**
   - Programs designed to inspire, educate, and mentor the next generation of aerospace engineers and scientists.

10. **The Team (`Team.tsx`)**
    - Grid showcasing leadership, propulsion engineers, avionics specialists, and mission operations team members.

11. **Projects (`Projects.tsx`)**
    - Active and upcoming mission milestones, prototype testing, and engineering objectives.

12. **News & Press (`News.tsx`)**
    - Latest milestones, press releases, test firing reports, and media coverage.

13. **Media Gallery (`Gallery.tsx`)**
    - Responsive filterable multimedia gallery featuring propulsion test footage, sounding rocket launches, and workshop videos with fullscreen modal playback.

14. **Partners & Collaborators (`Partners.tsx`)**
    - Industry and academic collaboration network.

15. **Careers (`Careers.tsx`)**
    - Open positions in Propulsion Engineering, Flight Software, Avionics, and Mechanical Design.

16. **Contact & Socials (`Contact.tsx` & `Footer.tsx`)**
    - Interactive contact inquiry form, direct headquarters info, and official social connectivity:
      - **LinkedIn:** [linkedin.com/company/navgal-aerospace](https://www.linkedin.com/company/navgal-aerospace/)
      - **Instagram:** [instagram.com/navgal_aero](https://www.instagram.com/navgal_aero/)

---

## Tech Stack

- **Framework:** Next.js (Turbopack, App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Custom CSS Variables
- **Animations:** GSAP (GreenSock) + ScrollTrigger
- **Smooth Scrolling:** @studio-freight/lenis (Lenis Smooth Scroll)
- **3D Graphics & Starfield:** Three.js / React Three Fiber (`SceneProvider.tsx`)
- **Database & Auth:** Supabase PostgreSQL with RLS and Audit Logging
- **Hosting / CI/CD:** Vercel Edge Network

---

## Local Development

### Prerequisites
- Node.js 18.x or later
- npm / pnpm / yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/braverocker302/Navgal.git

# Navigate to directory
cd navgal-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run start
```

---

## Deployment

The site is configured for continuous deployment on **Vercel**:

```bash
# Deploy to production
npx vercel --prod
```

---

## Admin Console

The platform includes a dedicated **Mission Admin Console** (`/admin-console-x7k9`) secured by Supabase Auth and Row Level Security for managing all public website content, telemetry parameters, media uploads, and inquiry transmissions.
