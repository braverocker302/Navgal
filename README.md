# 🚀 Navgal Aerospace — Official Web Platform

Welcome to the official repository for the **Navgal Aerospace** website. Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP / ScrollTrigger**, **Lenis Smooth Scroll**, and **Three.js / React Three Fiber**.

🌐 **Live Production URL:** [https://navgal-website.vercel.app](https://navgal-website.vercel.app)

---

## 🛰️ Website Overview & Sections

The website is engineered with a **dark aerospace aesthetic** (Deep Space Black `#05070B`, Space Navy `#0B1220`, Ice White/Platinum `#D7E0E8`, and Rocket Orange `#FF6A2A`), high-performance 60fps smooth scrolling, interactive media, and subtle scroll-triggered 3D depth.

### 🌟 Sections Included:

1. **Cinematic Logo Reveal (`LogoReveal.tsx`)**
   - High-definition video intro playback with audio toggle and seamless fade transition into the site.

2. **Hero Section (`Hero.tsx`)**
   - Dynamic typography, live telemetry badges (`NAV-01: LAUNCHING SOON`), and the transparent NAV-1 rocket visual with scroll-driven parallax movement.

3. **About Navgal (`About.tsx`)**
   - Mission statement, core aerospace values, engineering metrics, and company overview.

4. **NAV Rocket Program (`NavProgram.tsx`)**
   - Interactive vehicle showcase featuring **NAV-1** (Sounding Rocket), **NAV-2**, and **NAV-3** (Orbital Launch Vehicle) with technical telemetry, stage breakdowns, and performance specs.

5. **Technology & Engineering (`Technology.tsx`)**
   - Deep dive into propulsion systems, onboard resource generation, avionics, telemetry, and advanced recovery systems.

6. **Research & Development (`Research.tsx`)**
   - R&D roadmaps, subscale testing, computational fluid dynamics (CFD), and test firing data.

7. **Orbital Sustainability (`OrbitalSustainability.tsx`)**
   - Long-term initiatives for space debris tracking, proximity rendezvous dynamics, and controlled deorbiting with scroll-drawing orbital trajectory graphics.

8. **Education & Outreach (`Education.tsx`)**
   - Programs designed to inspire, educate, and mentor the next generation of aerospace engineers and scientists.

9. **Projects (`Projects.tsx`)**
   - Active and upcoming mission milestones, prototype testing, and engineering objectives.

10. **Mission Control (`MissionControl.tsx`)**
    - Live countdown timer to upcoming launches, orbital trajectory telemetry simulation, and launch sequence status.

11. **Mission & Vision (`MissionVision.tsx`)**
    - Company principles, long-term exploration goals, and vision for sustainable space access.

12. **The Team (`Team.tsx`)**
    - Grid showcasing leadership, propulsion engineers, avionics specialists, and mission operations team members with placeholder portraits.

13. **Media Gallery (`Gallery.tsx`)**
    - Responsive filterable multimedia gallery featuring high-resolution propulsion test footage, sounding rocket launches, and workshop videos with fullscreen modal playback.

14. **News & Press (`News.tsx`)**
    - Latest milestones, press releases, test firing reports, and media coverage.

15. **Partners & Collaborators (`Partners.tsx`)**
    - Industry and academic collaboration network.

16. **Careers (`Careers.tsx`)**
    - Open positions in Propulsion Engineering, Flight Software, Avionics, and Mechanical Design.

17. **Contact & Socials (`Contact.tsx` & `Footer.tsx`)**
    - Interactive contact inquiry form, direct headquarters info, and official social connectivity:
      - **LinkedIn:** [linkedin.com/company/navgal-aerospace](https://www.linkedin.com/company/navgal-aerospace/)
      - **Instagram:** [instagram.com/navgal_aero](https://www.instagram.com/navgal_aero/)

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16.3 (Turbopack, App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Custom CSS Variables & Glassmorphism
- **Animations:** GSAP (GreenSock) + ScrollTrigger
- **Smooth Scrolling:** @studio-freight/lenis (Lenis Smooth Scroll)
- **3D Graphics & Starfield:** Three.js / React Three Fiber (`SceneProvider.tsx`)
- **Hosting / CI/CD:** Vercel Edge Network

---

## 💻 Local Development

### Prerequisites
- Node.js 18.x or later
- npm / pnpm / yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/navgal-website.git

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

## 🚀 Deployment

The site is configured for continuous deployment on **Vercel**:

```bash
# Deploy to production
npx vercel --prod
```

---

## 🔐 Admin Page & Content Management Status

> **Note on Admin Page:**
> Currently, the website is built as a **high-performance static & dynamic frontend**.
> There is **no default admin dashboard or password configured yet**.
>
> If you would like an Admin Dashboard, we can implement one with:
> - **Secure Admin Route (`/admin`)** with password / email PIN login
> - **Content Management (CMS)** to dynamically add/edit:
>   - Team members & roles
>   - Gallery videos & photos
>   - News & press releases
>   - View contact form submissions
