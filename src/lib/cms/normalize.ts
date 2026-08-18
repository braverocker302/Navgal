import {
  SiteSettings,
  HeroContent,
  MissionVisionContent,
  AboutContent,
  NavProgramItem,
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
  SocialLinks,
  NavRocketStatus,
  ContentStatus,
} from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";

export function normalizeSocialLinks(raw?: any): SocialLinks {
  const seed = INITIAL_CMS_SEED.site_settings.social_links;
  return {
    linkedin: typeof raw?.linkedin === "string" ? raw.linkedin : seed.linkedin,
    instagram: typeof raw?.instagram === "string" ? raw.instagram : seed.instagram,
    youtube: typeof raw?.youtube === "string" ? raw.youtube : seed.youtube,
    github: typeof raw?.github === "string" ? raw.github : seed.github,
    twitter: typeof raw?.twitter === "string" ? raw.twitter : seed.twitter,
  };
}

export function normalizeSiteSettings(raw?: any): SiteSettings {
  const seed = INITIAL_CMS_SEED.site_settings;
  if (!raw || typeof raw !== "object") return seed;

  return {
    id: typeof raw.id === "string" ? raw.id : seed.id,
    company_name: typeof raw.company_name === "string" ? raw.company_name : seed.company_name,
    tagline: typeof raw.tagline === "string" ? raw.tagline : seed.tagline,
    logo_url: typeof raw.logo_url === "string" ? raw.logo_url : seed.logo_url,
    favicon_url: typeof raw.favicon_url === "string" ? raw.favicon_url : seed.favicon_url,
    contact_email: typeof raw.contact_email === "string" ? raw.contact_email : seed.contact_email,
    phone: typeof raw.phone === "string" ? raw.phone : seed.phone,
    address: typeof raw.address === "string" ? raw.address : seed.address,
    social_links: normalizeSocialLinks(raw.social_links),
    navbar_items: Array.isArray(raw.navbar_items) && raw.navbar_items.length > 0 ? raw.navbar_items : seed.navbar_items,
    footer_text: typeof raw.footer_text === "string" ? raw.footer_text : seed.footer_text,
    copyright: typeof raw.copyright === "string" ? raw.copyright : seed.copyright,
    seo: {
      title: typeof raw.seo?.title === "string" ? raw.seo.title : seed.seo.title,
      description: typeof raw.seo?.description === "string" ? raw.seo.description : seed.seo.description,
      og_image: typeof raw.seo?.og_image === "string" ? raw.seo.og_image : seed.seo.og_image,
    },
    updated_at: raw.updated_at,
  };
}

export function normalizeHero(raw?: any): HeroContent {
  const seed = INITIAL_CMS_SEED.hero;
  if (!raw || typeof raw !== "object") return seed;

  return {
    id: typeof raw.id === "string" ? raw.id : seed.id,
    eyebrow: typeof raw.eyebrow === "string" ? raw.eyebrow : seed.eyebrow,
    title: typeof raw.title === "string" ? raw.title : seed.title,
    highlight_word: typeof raw.highlight_word === "string" ? raw.highlight_word : seed.highlight_word,
    description: typeof raw.description === "string" ? raw.description : seed.description,
    primary_cta_text: typeof raw.primary_cta_text === "string" ? raw.primary_cta_text : seed.primary_cta_text,
    primary_cta_url: typeof raw.primary_cta_url === "string" ? raw.primary_cta_url : seed.primary_cta_url,
    secondary_cta_text: typeof raw.secondary_cta_text === "string" ? raw.secondary_cta_text : seed.secondary_cta_text,
    secondary_cta_url: typeof raw.secondary_cta_url === "string" ? raw.secondary_cta_url : seed.secondary_cta_url,
    image_url: typeof raw.image_url === "string" ? raw.image_url : seed.image_url,
    video_url: typeof raw.video_url === "string" ? raw.video_url : seed.video_url,
    logo_reveal_video_url: typeof raw.logo_reveal_video_url === "string" ? raw.logo_reveal_video_url : seed.logo_reveal_video_url,
    telemetry_badge: typeof raw.telemetry_badge === "string" ? raw.telemetry_badge : seed.telemetry_badge,
    telemetry_status: typeof raw.telemetry_status === "string" ? raw.telemetry_status : seed.telemetry_status,
    is_active: typeof raw.is_active === "boolean" ? raw.is_active : seed.is_active,
    updated_at: raw.updated_at,
  };
}

export function normalizeMissions(raw?: any): MissionVisionContent {
  const seed = INITIAL_CMS_SEED.missions;
  if (!raw || typeof raw !== "object") return seed;

  return {
    id: typeof raw.id === "string" ? raw.id : seed.id,
    mission_text: typeof raw.mission_text === "string" ? raw.mission_text : seed.mission_text,
    vision_text: typeof raw.vision_text === "string" ? raw.vision_text : seed.vision_text,
    core_values: Array.isArray(raw.core_values) && raw.core_values.length > 0 ? raw.core_values : seed.core_values,
    updated_at: raw.updated_at,
  };
}

export function normalizeAbout(raw?: any): AboutContent {
  const seed = INITIAL_CMS_SEED.about;
  if (!raw || typeof raw !== "object") return seed;

  return {
    id: typeof raw.id === "string" ? raw.id : seed.id,
    title: typeof raw.title === "string" ? raw.title : seed.title,
    description: typeof raw.description === "string" ? raw.description : seed.description,
    philosophy: typeof raw.philosophy === "string" ? raw.philosophy : seed.philosophy,
    why_navgal: typeof raw.why_navgal === "string" ? raw.why_navgal : seed.why_navgal,
    long_term_direction: typeof raw.long_term_direction === "string" ? raw.long_term_direction : seed.long_term_direction,
    images: Array.isArray(raw.images) ? raw.images : seed.images,
    cta_text: typeof raw.cta_text === "string" ? raw.cta_text : seed.cta_text,
    cta_url: typeof raw.cta_url === "string" ? raw.cta_url : seed.cta_url,
    updated_at: raw.updated_at,
  };
}

export function normalizeNavProgram(raw: any, fallbackIndex = 0): NavProgramItem {
  const seed = INITIAL_CMS_SEED.nav_programs[fallbackIndex] || INITIAL_CMS_SEED.nav_programs[0];
  if (!raw || typeof raw !== "object") return seed;

  return {
    id: raw.id,
    slug: typeof raw.slug === "string" ? raw.slug : seed.slug,
    name: typeof raw.name === "string" ? raw.name : seed.name,
    vehicle_type: typeof raw.vehicle_type === "string" ? raw.vehicle_type : seed.vehicle_type,
    description: typeof raw.description === "string" ? raw.description : seed.description,
    status: (raw.status as NavRocketStatus) || seed.status,
    status_label: typeof raw.status_label === "string" ? raw.status_label : (raw.status || seed.status_label),
    hero_image: typeof raw.hero_image === "string" ? raw.hero_image : seed.hero_image,
    gallery_images: Array.isArray(raw.gallery_images) ? raw.gallery_images : [],
    video_url: raw.video_url,
    model_3d_url: raw.model_3d_url,
    mission_objective: typeof raw.mission_objective === "string" ? raw.mission_objective : seed.mission_objective,
    development_info: typeof raw.development_info === "string" ? raw.development_info : seed.development_info,
    next_milestone: typeof raw.next_milestone === "string" ? raw.next_milestone : seed.next_milestone,
    specs: (raw.specs && typeof raw.specs === "object") ? raw.specs : seed.specs,
    progress_propulsion: typeof raw.progress_propulsion === "number" ? raw.progress_propulsion : seed.progress_propulsion,
    progress_systems: typeof raw.progress_systems === "number" ? raw.progress_systems : seed.progress_systems,
    progress_avionics: typeof raw.progress_avionics === "number" ? raw.progress_avionics : seed.progress_avionics,
    is_featured: typeof raw.is_featured === "boolean" ? raw.is_featured : seed.is_featured,
    status_visibility: (raw.status_visibility as ContentStatus) || "PUBLISHED",
    display_order: typeof raw.display_order === "number" ? raw.display_order : fallbackIndex + 1,
    updated_at: raw.updated_at,
  };
}

export function normalizeNavPrograms(raw?: any): NavProgramItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return INITIAL_CMS_SEED.nav_programs;
  return raw.map((item, idx) => normalizeNavProgram(item, idx));
}

export function normalizeTeamMembers(raw?: any): TeamMemberItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return INITIAL_CMS_SEED.team_members;
  return raw.map((item, idx) => ({
    id: item.id,
    name: typeof item.name === "string" ? item.name : `Member ${idx + 1}`,
    role: typeof item.role === "string" ? item.role : "Aerospace Engineer",
    department: typeof item.department === "string" ? item.department : "Engineering",
    photo_url: typeof item.photo_url === "string" ? item.photo_url : undefined,
    bio: item.bio,
    social_links: item.social_links || {},
    display_order: typeof item.display_order === "number" ? item.display_order : idx + 1,
    status: (item.status as ContentStatus) || "PUBLISHED",
    updated_at: item.updated_at,
  }));
}

export function normalizeNewsPosts(raw?: any): NewsPostItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return INITIAL_CMS_SEED.news_posts;
  return raw.map((item, idx) => ({
    id: item.id,
    title: typeof item.title === "string" ? item.title : "Milestone Update",
    slug: typeof item.slug === "string" ? item.slug : `milestone-${idx + 1}`,
    excerpt: typeof item.excerpt === "string" ? item.excerpt : "",
    content: typeof item.content === "string" ? item.content : "",
    featured_image: item.featured_image,
    category: typeof item.category === "string" ? item.category : "Milestone",
    author: typeof item.author === "string" ? item.author : "Navgal Media",
    published_date: typeof item.published_date === "string" ? item.published_date : "2026-08-18",
    is_featured: Boolean(item.is_featured),
    status: (item.status as ContentStatus) || "PUBLISHED",
    updated_at: item.updated_at,
  }));
}

export function normalizeGalleryItems(raw?: any): GalleryItemData[] {
  if (!Array.isArray(raw) || raw.length === 0) return INITIAL_CMS_SEED.gallery_items;
  return raw.map((item, idx) => ({
    id: item.id,
    title: typeof item.title === "string" ? item.title : `Media Item ${idx + 1}`,
    type: item.type === "video" ? "video" : "image",
    category: typeof item.category === "string" ? item.category : "Testing",
    src: typeof item.src === "string" ? item.src : "/assets/rockets/navgal-rocket-transparent.png",
    aspect: item.aspect || "wide",
    description: typeof item.description === "string" ? item.description : "",
    alt_text: item.alt_text,
    display_order: typeof item.display_order === "number" ? item.display_order : idx + 1,
    status: (item.status as ContentStatus) || "PUBLISHED",
    updated_at: item.updated_at,
  }));
}

export function normalizeCareers(raw?: any): CareerItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return INITIAL_CMS_SEED.careers;
  return raw.map((item, idx) => ({
    id: item.id,
    title: typeof item.title === "string" ? item.title : "Aerospace Engineer",
    slug: typeof item.slug === "string" ? item.slug : `career-${idx + 1}`,
    department: typeof item.department === "string" ? item.department : "Engineering",
    location: typeof item.location === "string" ? item.location : "Tamil Nadu, India",
    type: typeof item.type === "string" ? item.type : "Full-Time",
    experience: typeof item.experience === "string" ? item.experience : "2+ Years",
    description: typeof item.description === "string" ? item.description : "",
    requirements: Array.isArray(item.requirements) ? item.requirements : [],
    responsibilities: Array.isArray(item.responsibilities) ? item.responsibilities : [],
    status: (item.status as ContentStatus) || "PUBLISHED",
    display_order: typeof item.display_order === "number" ? item.display_order : idx + 1,
    updated_at: item.updated_at,
  }));
}

export function normalizeFullCmsDataset(raw?: any): FullCmsDataset {
  return {
    site_settings: normalizeSiteSettings(raw?.site_settings),
    hero: normalizeHero(raw?.hero),
    missions: normalizeMissions(raw?.missions),
    about: normalizeAbout(raw?.about),
    nav_programs: normalizeNavPrograms(raw?.nav_programs),
    research: Array.isArray(raw?.research) && raw.research.length > 0 ? raw.research : INITIAL_CMS_SEED.research,
    orbital_sustainability: (raw?.orbital_sustainability && typeof raw.orbital_sustainability === "object") ? raw.orbital_sustainability : INITIAL_CMS_SEED.orbital_sustainability,
    mission_control: (raw?.mission_control && typeof raw.mission_control === "object") ? raw.mission_control : INITIAL_CMS_SEED.mission_control,
    education_programs: Array.isArray(raw?.education_programs) && raw.education_programs.length > 0 ? raw.education_programs : INITIAL_CMS_SEED.education_programs,
    projects: Array.isArray(raw?.projects) && raw.projects.length > 0 ? raw.projects : INITIAL_CMS_SEED.projects,
    team_members: normalizeTeamMembers(raw?.team_members),
    news_posts: normalizeNewsPosts(raw?.news_posts),
    gallery_items: normalizeGalleryItems(raw?.gallery_items),
    partners: Array.isArray(raw?.partners) && raw.partners.length > 0 ? raw.partners : INITIAL_CMS_SEED.partners,
    careers: normalizeCareers(raw?.careers),
  };
}
