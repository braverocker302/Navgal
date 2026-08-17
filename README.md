# NAVGAL Aerospace & Space Technology — Official Website

Official website foundation for **NAVGAL**, engineered for high-cadence orbital systems, rocket architectures, and deep-space sustainability platforms.

## Architecture Overview (Step 1 Foundation)

* **Design System & Tokens**: `css/tokens.css` (Deep space obsidian `#05070B`, spacecraft charcoal `#0E121A`, restrained telemetry ion cyan `#38BDF8`).
* **Typography System**: `css/typography.css` (`Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`).
* **Navigation Architecture**: `js/components/Navbar.js` & `css/navbar.css` (Glassmorphic scroll blur, mobile drawer, 11-section roadmap).
* **Cinematic Hero**: `js/components/Hero.js` & `css/hero.css` (Full-screen `<video>` slot, dark multi-stop gradient overlay, ambient standby fallback).
* **Modular Reusable Components**:
  - `Button.js` (Primary, Secondary Glass, Ghost, Telemetry Link)
  - `Section.js` & `SectionHeading.js` (Aerospace section wrappers & telemetry kickers)
  - `TextBlock.js` (Telemetry cards & spec metric counters)
  - `MediaContainer.js` (Aspect-ratio preserved cinematic frames)
  - `BackgroundLayer.js` (Layered deep space canvas & atmospheric ambient drift)
  - `Footer.js` (Global directory & live telemetry timestamp)
  - `LoadingScreen.js` (Telemetry preloader sequence)

## Dropping in the Hero Video Asset

To integrate your official **NAVGAL logo / reveal video**:
1. Copy your video file to:
   ```
   assets/videos/navgal-hero.mp4
   ```
2. The website will automatically detect and load the video upon page refresh.
