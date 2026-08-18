import { createServerSupabaseClient } from "@/lib/supabase/server";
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
  normalizeFullCmsDataset,
} from "@/lib/cms/normalize";
import {
  SiteSettings,
  HeroContent,
  MissionVisionContent,
  AboutContent,
  NavProgramItem,
  TechnologyItem,
  ResearchItem,
  OrbitalSustainabilityContent,
  MissionControlContent,
  EducationItem,
  ProjectItem,
  TeamMemberItem,
  NewsPostItem,
  GalleryItemData,
  PartnerItem,
  CareerItem,
  FullCmsDataset,
} from "@/types/cms";

const isProduction = process.env.NODE_ENV === "production";

function handleUnavailableDatabase(section: string): never | null {
  if (isProduction) {
    throw new Error(
      `[CMS ERROR] Supabase database is unreachable or unconfigured for section '${section}' in production environment.`
    );
  }
  return null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("site_settings");
    return INITIAL_CMS_SEED.site_settings;
  }

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", "global")
    .single();

  if (error || !data) {
    handleUnavailableDatabase("site_settings");
    return INITIAL_CMS_SEED.site_settings;
  }
  return normalizeSiteSettings(data);
}

export async function getHeroContent(): Promise<HeroContent> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("hero");
    return INITIAL_CMS_SEED.hero;
  }

  const { data, error } = await supabase
    .from("hero")
    .select("*")
    .eq("id", "hero_main")
    .single();

  if (error || !data) {
    handleUnavailableDatabase("hero");
    return INITIAL_CMS_SEED.hero;
  }
  return normalizeHero(data);
}

export async function getMissionVision(): Promise<MissionVisionContent> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("missions");
    return INITIAL_CMS_SEED.missions;
  }

  const { data, error } = await supabase
    .from("missions")
    .select("*")
    .eq("id", "mission_vision")
    .single();

  if (error || !data) {
    handleUnavailableDatabase("missions");
    return INITIAL_CMS_SEED.missions;
  }
  return normalizeMissions(data);
}

export async function getAboutContent(): Promise<AboutContent> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("about");
    return INITIAL_CMS_SEED.about;
  }

  const { data, error } = await supabase
    .from("about")
    .select("*")
    .eq("id", "about_main")
    .single();

  if (error || !data) {
    handleUnavailableDatabase("about");
    return INITIAL_CMS_SEED.about;
  }
  return normalizeAbout(data);
}

export async function getNavPrograms(): Promise<NavProgramItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("nav_programs");
    return INITIAL_CMS_SEED.nav_programs;
  }

  const { data, error } = await supabase
    .from("nav_programs")
    .select("*")
    .eq("status_visibility", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("nav_programs");
    return INITIAL_CMS_SEED.nav_programs;
  }
  return normalizeNavPrograms(data);
}

export async function getTechnologies(): Promise<TechnologyItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("technologies");
    return INITIAL_CMS_SEED.technologies;
  }

  const { data, error } = await supabase
    .from("technologies")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("technologies");
    return INITIAL_CMS_SEED.technologies;
  }
  return data as TechnologyItem[];
}

export async function getResearch(): Promise<ResearchItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("research");
    return INITIAL_CMS_SEED.research;
  }

  const { data, error } = await supabase
    .from("research")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("research");
    return INITIAL_CMS_SEED.research;
  }
  return data as ResearchItem[];
}

export async function getOrbitalSustainability(): Promise<OrbitalSustainabilityContent> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("orbital_sustainability");
    return INITIAL_CMS_SEED.orbital_sustainability;
  }

  const { data, error } = await supabase
    .from("orbital_sustainability")
    .select("*")
    .eq("id", "orbital_main")
    .single();

  if (error || !data) {
    handleUnavailableDatabase("orbital_sustainability");
    return INITIAL_CMS_SEED.orbital_sustainability;
  }
  return data as OrbitalSustainabilityContent;
}

export async function getMissionControl(): Promise<MissionControlContent> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("mission_control");
    return INITIAL_CMS_SEED.mission_control;
  }

  const { data, error } = await supabase
    .from("mission_control")
    .select("*")
    .eq("id", "mission_control_main")
    .single();

  if (error || !data) {
    handleUnavailableDatabase("mission_control");
    return INITIAL_CMS_SEED.mission_control;
  }
  return data as MissionControlContent;
}

export async function getEducationPrograms(): Promise<EducationItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("education_programs");
    return INITIAL_CMS_SEED.education_programs;
  }

  const { data, error } = await supabase
    .from("education_programs")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("education_programs");
    return INITIAL_CMS_SEED.education_programs;
  }
  return data as EducationItem[];
}

export async function getProjects(): Promise<ProjectItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("projects");
    return INITIAL_CMS_SEED.projects;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("projects");
    return INITIAL_CMS_SEED.projects;
  }
  return data as ProjectItem[];
}

export async function getTeamMembers(): Promise<TeamMemberItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("team_members");
    return INITIAL_CMS_SEED.team_members;
  }

  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("team_members");
    return INITIAL_CMS_SEED.team_members;
  }
  return normalizeTeamMembers(data);
}

export async function getNewsPosts(): Promise<NewsPostItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("news_posts");
    return INITIAL_CMS_SEED.news_posts;
  }

  const { data, error } = await supabase
    .from("news_posts")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("published_date", { ascending: false });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("news_posts");
    return INITIAL_CMS_SEED.news_posts;
  }
  return normalizeNewsPosts(data);
}

export async function getGalleryItems(): Promise<GalleryItemData[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("gallery_items");
    return INITIAL_CMS_SEED.gallery_items;
  }

  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("gallery_items");
    return INITIAL_CMS_SEED.gallery_items;
  }
  return normalizeGalleryItems(data);
}

export async function getPartners(): Promise<PartnerItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("partners");
    return INITIAL_CMS_SEED.partners;
  }

  const { data, error } = await supabase
    .from("partners")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("partners");
    return INITIAL_CMS_SEED.partners;
  }
  return data as PartnerItem[];
}

export async function getCareers(): Promise<CareerItem[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    handleUnavailableDatabase("careers");
    return INITIAL_CMS_SEED.careers;
  }

  const { data, error } = await supabase
    .from("careers")
    .select("*")
    .eq("status", "PUBLISHED")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    handleUnavailableDatabase("careers");
    return INITIAL_CMS_SEED.careers;
  }
  return normalizeCareers(data);
}

export async function getFullCmsDataset(): Promise<FullCmsDataset> {
  const [
    site_settings,
    hero,
    missions,
    about,
    nav_programs,
    technologies,
    research,
    orbital_sustainability,
    mission_control,
    education_programs,
    projects,
    team_members,
    news_posts,
    gallery_items,
    partners,
    careers,
  ] = await Promise.all([
    getSiteSettings(),
    getHeroContent(),
    getMissionVision(),
    getAboutContent(),
    getNavPrograms(),
    getTechnologies(),
    getResearch(),
    getOrbitalSustainability(),
    getMissionControl(),
    getEducationPrograms(),
    getProjects(),
    getTeamMembers(),
    getNewsPosts(),
    getGalleryItems(),
    getPartners(),
    getCareers(),
  ]);

  return normalizeFullCmsDataset({
    site_settings,
    hero,
    missions,
    about,
    nav_programs,
    technologies,
    research,
    orbital_sustainability,
    mission_control,
    education_programs,
    projects,
    team_members,
    news_posts,
    gallery_items,
    partners,
    careers,
  });
}
