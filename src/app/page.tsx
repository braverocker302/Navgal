"use client";

import { useState, useCallback, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LogoReveal from "@/components/sections/LogoReveal";
import Hero from "@/components/sections/Hero";
import MissionVision from "@/components/sections/MissionVision";
import About from "@/components/sections/About";
import NavProgram from "@/components/sections/NavProgram";
import Technology from "@/components/sections/Technology";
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
          resTech,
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
          fetch("/api/admin/content/technologies").then((r) => r.json()),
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
          technologies:
            resTech.status === "fulfilled" && Array.isArray(resTech.value?.data) && resTech.value.data.length > 0
              ? resTech.value.data
              : prev.technologies,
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
      {/* Logo Reveal video on every refresh */}
      {phase === "reveal" && (
        <LogoReveal
          onComplete={handleRevealComplete}
          videoUrl={cmsData.hero.logo_reveal_video_url}
        />
      )}

      {/* Main Website with smooth crossfade */}
      <div
        className={`transition-opacity duration-1000 ${
          phase === "main" ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* 3D Atmospheric Canvas */}
        <SceneProvider />

        {/* Navigation */}
        <Navbar />

        {/* Content Journey */}
        <main className="content-overlay">
          <Hero content={cmsData.hero} />
          <MissionVision content={cmsData.missions} />
          <About content={cmsData.about} />
          <NavProgram items={cmsData.nav_programs} />
          <Technology />
          <Research />
          <OrbitalSustainability />
          <MissionControl />
          <Education />
          <Team members={cmsData.team_members} />
          <Projects />
          <News posts={cmsData.news_posts} />
          <Gallery items={cmsData.gallery_items} />
          <Partners />
          <Careers jobs={cmsData.careers} />
          <Contact settings={cmsData.site_settings} />
        </main>

        {/* Footer */}
        <Footer settings={cmsData.site_settings} />
      </div>
    </>
  );
}
