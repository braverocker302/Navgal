"use client";

import { useState, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LogoReveal from "@/components/sections/LogoReveal";
import RevealOfNavgalSection from "@/components/sections/RevealOfNavgalSection";
import Hero from "@/components/sections/Hero";
import MissionVision from "@/components/sections/MissionVision";
import About from "@/components/sections/About";
import NavProgram from "@/components/sections/NavProgram";
import Research from "@/components/sections/Research";
import OrbitalSustainability from "@/components/sections/OrbitalSustainability";
import MissionControl from "@/components/sections/MissionControl";
import Education from "@/components/sections/Education";
import Team from "@/components/sections/Team";
import Projects from "@/components/sections/Projects";
import News from "@/components/sections/News";
import Gallery from "@/components/sections/Gallery";
import Partners from "@/components/sections/Partners";
import Careers from "@/components/sections/Careers";
import Contact from "@/components/sections/Contact";
import {
  CinematicMediaSection,
  CINEMATIC_SPACE_SECTIONS,
} from "@/components/sections/CinematicMedia";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";
import {
  normalizeSiteSettings,
  normalizeHero,
  normalizeMissions,
  normalizeAbout,
  normalizeNavPrograms,
  normalizeTeamMembers,
  normalizeNewsPosts,
  normalizeGalleryItems,
  normalizeCareers,
} from "@/lib/cms/normalize";
import { FullCmsDataset } from "@/types/cms";

// Dynamic import for 3D scene — client only
const SceneProvider = dynamic(
  () => import("@/components/three/SceneProvider"),
  { ssr: false }
);

export default function Home() {
  const [phase, setPhase] = useState<"reveal" | "main">("reveal");
  const [cmsData, setCmsData] = useState<FullCmsDataset>(INITIAL_CMS_SEED);

  // Fetch dynamic CMS data on mount and normalize
  useEffect(() => {
    async function loadCmsData() {
      try {
        const [
          resSettings,
          resHero,
          resMissions,
          resAbout,
          resNav,
          resResearch,
          resOrbital,
          resMC,
          resEdu,
          resProj,
          resTeam,
          resNews,
          resGallery,
          resPartners,
          resCareers,
        ] = await Promise.allSettled([
          fetch("/api/admin/content/settings").then((r) => r.json()),
          fetch("/api/admin/content/hero").then((r) => r.json()),
          fetch("/api/admin/content/missions").then((r) => r.json()),
          fetch("/api/admin/content/about").then((r) => r.json()),
          fetch("/api/admin/content/nav-programs").then((r) => r.json()),
          fetch("/api/admin/content/research").then((r) => r.json()),
          fetch("/api/admin/content/orbital").then((r) => r.json()),
          fetch("/api/admin/content/mission-control").then((r) => r.json()),
          fetch("/api/admin/content/education").then((r) => r.json()),
          fetch("/api/admin/content/projects").then((r) => r.json()),
          fetch("/api/admin/content/team").then((r) => r.json()),
          fetch("/api/admin/content/news").then((r) => r.json()),
          fetch("/api/admin/content/gallery").then((r) => r.json()),
          fetch("/api/admin/content/partners").then((r) => r.json()),
          fetch("/api/admin/content/careers").then((r) => r.json()),
        ]);

        setCmsData((prev) => ({
          site_settings:
            resSettings.status === "fulfilled" && resSettings.value?.data
              ? normalizeSiteSettings(resSettings.value.data)
              : prev.site_settings,
          hero:
            resHero.status === "fulfilled" && resHero.value?.data
              ? normalizeHero(resHero.value.data)
              : prev.hero,
          missions:
            resMissions.status === "fulfilled" && resMissions.value?.data
              ? normalizeMissions(resMissions.value.data)
              : prev.missions,
          about:
            resAbout.status === "fulfilled" && resAbout.value?.data
              ? normalizeAbout(resAbout.value.data)
              : prev.about,
          nav_programs:
            resNav.status === "fulfilled" && Array.isArray(resNav.value?.data)
              ? normalizeNavPrograms(resNav.value.data)
              : prev.nav_programs,
          research:
            resResearch.status === "fulfilled" && Array.isArray(resResearch.value?.data) && resResearch.value.data.length > 0
              ? resResearch.value.data
              : prev.research,
          orbital_sustainability:
            resOrbital.status === "fulfilled" && resOrbital.value?.data
              ? resOrbital.value.data
              : prev.orbital_sustainability,
          mission_control:
            resMC.status === "fulfilled" && resMC.value?.data
              ? resMC.value.data
              : prev.mission_control,
          education_programs:
            resEdu.status === "fulfilled" && Array.isArray(resEdu.value?.data) && resEdu.value.data.length > 0
              ? resEdu.value.data
              : prev.education_programs,
          projects:
            resProj.status === "fulfilled" && Array.isArray(resProj.value?.data) && resProj.value.data.length > 0
              ? resProj.value.data
              : prev.projects,
          team_members:
            resTeam.status === "fulfilled" && Array.isArray(resTeam.value?.data)
              ? normalizeTeamMembers(resTeam.value.data)
              : prev.team_members,
          news_posts:
            resNews.status === "fulfilled" && Array.isArray(resNews.value?.data)
              ? normalizeNewsPosts(resNews.value.data)
              : prev.news_posts,
          gallery_items:
            resGallery.status === "fulfilled" && Array.isArray(resGallery.value?.data)
              ? normalizeGalleryItems(resGallery.value.data)
              : prev.gallery_items,
          partners:
            resPartners.status === "fulfilled" && Array.isArray(resPartners.value?.data) && resPartners.value.data.length > 0
              ? resPartners.value.data
              : prev.partners,
          careers:
            resCareers.status === "fulfilled" && Array.isArray(resCareers.value?.data)
              ? normalizeCareers(resCareers.value.data)
              : prev.careers,
        }));
      } catch (err) {
        console.warn("Using initial CMS dataset:", err);
      }
    }

    loadCmsData();
  }, []);

  const handleRevealComplete = useCallback(() => {
    setPhase("main");
  }, []);

  return (
    <>
      {/* ── INTRO: Logo Reveal Video with Skip Intro Button ── */}
      {phase === "reveal" && (
        <LogoReveal
          onComplete={handleRevealComplete}
          videoUrl="/assets/branding/Logo Video.mp4"
        />
      )}

      {/* ── MAIN FULL-SCREEN SPACEX-STYLE AEROSPACE EXPERIENCE ── */}
      <div
        className={`w-full min-h-screen bg-[#05070B] text-[#F2F5F7] overflow-x-hidden selection:bg-[#D6A84F]/30 selection:text-[#F2F5F7] transition-opacity duration-1000 ${
          phase === "main" ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* 3D Atmospheric Canvas */}
        <SceneProvider />

        {/* Global Navigation Bar */}
        <Navbar />

        {/* Full-Screen Edge-to-Edge Alternating Video / Photo Aerospace Journey */}
        <main className="content-overlay w-full">
          {/* SECTION 1: [VIDEO] Full-Screen 1m 49s Reveal of Navgal */}
          <RevealOfNavgalSection videoUrl="/assets/branding/Reveal of Navgal.mp4" />

          {/* SECTION 2: [HERO] Explore Navgal + Rocket + Live Telemetry */}
          <Hero content={cmsData.hero} />

          {/* SECTION 3: [PHOTO] Earth from Orbit — Mission & Vision */}
          <MissionVision content={cmsData.missions} />

          {/* SECTION 4: [PHOTO] Advanced Propulsion Combustion R&D Scene */}
          <CinematicMediaSection item={CINEMATIC_SPACE_SECTIONS.propulsionPhoto} />

          {/* SECTION 5: [ROCKET SHOWCASE] NAV Rocket Program (NAV-1, NAV-2, NAV-3) */}
          <NavProgram items={cmsData.nav_programs} />

          {/* SECTION 6: [PHOTO] Dual-Fuel Propulsion Research Scene */}
          <CinematicMediaSection item={CINEMATIC_SPACE_SECTIONS.dualFuelPhoto} />

          {/* SECTION 7: [VIDEO] Simulation & CFD Testing Scene */}
          <CinematicMediaSection item={CINEMATIC_SPACE_SECTIONS.rdVideo} />

          {/* SECTION 8: [RESEARCH] Active Ground & Flight R&D Data */}
          <Research />

          {/* SECTION 9: [PHOTO] Sustainable Orbital Infrastructure Scene */}
          <CinematicMediaSection item={CINEMATIC_SPACE_SECTIONS.orbitalPhoto} />

          {/* SECTION 10: [VIDEO] Toward Cleaner Orbits Space Debris Scene */}
          <CinematicMediaSection item={CINEMATIC_SPACE_SECTIONS.debrisVideo} />

          {/* SECTION 11: [ORBITAL] Orbital Sustainability & Dynamic Trajectory */}
          <OrbitalSustainability />

          {/* SECTION 12: [MISSION CONTROL] Launch Countdown & Telemetry Simulation */}
          <MissionControl />

          {/* SECTION 13: [PHOTO] Cultivating Aerospace Talent Scene */}
          <CinematicMediaSection item={CINEMATIC_SPACE_SECTIONS.educationPhoto} />

          {/* SECTION 14: [EDUCATION] Workshops, DIY Kits & Space Clubs */}
          <Education />

          {/* SECTION 15: [VIDEO] Flight Hardware Fabrication Milestones Scene */}
          <CinematicMediaSection item={CINEMATIC_SPACE_SECTIONS.projectsVideo} />

          {/* SECTION 16: [PROJECTS] Active Hardware Prototypes & Milestones */}
          <Projects />

          {/* SECTION 17: [ABOUT] Strategic Vision & Company Narrative */}
          <About content={cmsData.about} />

          {/* SECTION 18: [TEAM] Real Navgal Team Portraits */}
          <Team members={cmsData.team_members} />

          {/* SECTION 19: [GALLERY] Fullscreen Interactive Video Player */}
          <Gallery items={cmsData.gallery_items} />

          {/* SECTION 20: [NEWS] Press Releases & Updates */}
          <News posts={cmsData.news_posts} />

          {/* SECTION 21: [PARTNERS] Industry & Research Partners */}
          <Partners />

          {/* SECTION 22: [CAREERS] Join Navgal Aerospace */}
          <Careers jobs={cmsData.careers} />

          {/* SECTION 23: [CONTACT] Global Headquarters & Inquiries */}
          <Contact settings={cmsData.site_settings} />
        </main>

        {/* Global Footer */}
        <Footer settings={cmsData.site_settings} />
      </div>
    </>
  );
}
