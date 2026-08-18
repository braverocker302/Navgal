export type ContentStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

export type NavRocketStatus =
  | 'PLANNED'
  | 'R&D'
  | 'R&D IN PROGRESS'
  | 'IN DEVELOPMENT'
  | 'TESTING'
  | 'LAUNCHING SOON'
  | 'ACTIVE'
  | 'COMPLETED'
  | 'COMING SOON'
  | 'ARCHIVED';

export interface SocialLinks {
  linkedin: string;
  instagram: string;
  youtube: string;
  github: string;
  twitter: string;
}

export interface SiteSettings {
  id: string;
  company_name: string;
  tagline: string;
  logo_url: string;
  favicon_url: string;
  contact_email: string;
  phone: string;
  address: string;
  social_links: SocialLinks;
  navbar_items: Array<{ label: string; href: string }>;
  footer_text: string;
  copyright: string;
  seo: {
    title: string;
    description: string;
    og_image: string;
  };
  updated_at?: string;
}

export interface HeroContent {
  id: string;
  eyebrow: string;
  title: string;
  highlight_word: string;
  description: string;
  primary_cta_text: string;
  primary_cta_url: string;
  secondary_cta_text: string;
  secondary_cta_url: string;
  image_url: string;
  video_url: string;
  logo_reveal_video_url: string;
  telemetry_badge: string;
  telemetry_status: string;
  is_active: boolean;
  updated_at?: string;
}

export interface MissionVisionContent {
  id: string;
  mission_text: string;
  vision_text: string;
  core_values: Array<{ title: string; desc: string }>;
  updated_at?: string;
}

export interface AboutContent {
  id: string;
  title: string;
  description: string;
  philosophy: string;
  why_navgal: string;
  long_term_direction: string;
  images: string[];
  cta_text: string;
  cta_url: string;
  updated_at?: string;
}

export interface NavProgramItem {
  id?: string;
  slug: string;
  name: string;
  vehicle_type: string;
  description: string;
  status: NavRocketStatus;
  status_label: string;
  hero_image: string;
  gallery_images: string[];
  video_url?: string;
  model_3d_url?: string;
  mission_objective: string;
  development_info: string;
  next_milestone: string;
  specs: Record<string, string>;
  progress_propulsion: number;
  progress_systems: number;
  progress_avionics: number;
  is_featured: boolean;
  status_visibility: ContentStatus;
  display_order: number;
  updated_at?: string;
}

export interface TechnologyItem {
  id?: string;
  name: string;
  short_description: string;
  detailed_description: string;
  icon_name: string;
  image_url?: string;
  category: string;
  status: ContentStatus;
  display_order: number;
  updated_at?: string;
}

export interface ResearchItem {
  id?: string;
  research_area: string;
  description: string;
  technical_category: string;
  status_tag: 'RESEARCH' | 'DEVELOPMENT' | 'PROTOTYPE' | 'PLANNED';
  image_url?: string;
  video_url?: string;
  status: ContentStatus;
  display_order: number;
  updated_at?: string;
}

export interface OrbitalSustainabilityContent {
  id: string;
  title: string;
  description: string;
  long_term_vision: string;
  image_url?: string;
  video_url?: string;
  model_3d_url?: string;
  cta_text?: string;
  cta_url?: string;
  status: ContentStatus;
  updated_at?: string;
}

export interface MissionControlContent {
  id: string;
  current_mission: string;
  current_objective: string;
  nav1_status: string;
  nav2_status: string;
  nav3_status: string;
  propulsion_status: string;
  avionics_status: string;
  telemetry_status: string;
  recovery_status: string;
  next_milestone: string;
  target_launch_date: string;
  updated_at?: string;
}

export interface EducationItem {
  id?: string;
  name: string;
  description: string;
  image_url?: string;
  cta_text: string;
  link_url: string;
  status: ContentStatus;
  display_order: number;
  updated_at?: string;
}

export interface ProjectItem {
  id?: string;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  problem?: string;
  solution?: string;
  technology?: string;
  status_badge: string;
  images: string[];
  videos: string[];
  links: string[];
  date: string;
  is_featured: boolean;
  status: ContentStatus;
  display_order: number;
  updated_at?: string;
}

export interface TeamMemberItem {
  id?: string;
  name: string;
  role: string;
  department: string;
  photo_url?: string;
  bio?: string;
  social_links?: Record<string, string>;
  display_order: number;
  status: ContentStatus;
  updated_at?: string;
}

export interface NewsPostItem {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image?: string;
  category: string;
  author: string;
  published_date: string;
  is_featured: boolean;
  status: ContentStatus;
  updated_at?: string;
}

export interface GalleryItemData {
  id?: string;
  title: string;
  type: 'video' | 'image';
  category: string;
  src: string;
  aspect?: string;
  description: string;
  alt_text?: string;
  display_order: number;
  status: ContentStatus;
  updated_at?: string;
}

export interface PartnerItem {
  id?: string;
  name: string;
  type: string;
  description: string;
  logo_url?: string;
  website_url?: string;
  display_order: number;
  status: ContentStatus;
  updated_at?: string;
}

export interface CareerItem {
  id?: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
  status: ContentStatus;
  display_order: number;
  updated_at?: string;
}

export interface MediaItem {
  id?: string;
  name: string;
  file_url: string;
  file_type: 'image' | 'video' | '3d_model' | 'logo' | 'document';
  file_size?: number;
  category: string;
  alt_text?: string;
  is_public: boolean;
  created_at?: string;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  subject?: string;
  category?: string;
  message: string;
  status: 'NEW' | 'READ' | 'RESPONDED' | 'ARCHIVED';
  created_at?: string;
}

export interface AdminAuditLog {
  id: string;
  user_id?: string;
  user_email: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'PUBLISH' | 'ARCHIVE' | 'LOGIN' | 'PASSWORD_CHANGE';
  content_type: string;
  content_id?: string;
  changes?: Record<string, unknown>;
  created_at: string;
}

export interface FullCmsDataset {
  site_settings: SiteSettings;
  hero: HeroContent;
  missions: MissionVisionContent;
  about: AboutContent;
  nav_programs: NavProgramItem[];
  technologies: TechnologyItem[];
  research: ResearchItem[];
  orbital_sustainability: OrbitalSustainabilityContent;
  mission_control: MissionControlContent;
  education_programs: EducationItem[];
  projects: ProjectItem[];
  team_members: TeamMemberItem[];
  news_posts: NewsPostItem[];
  gallery_items: GalleryItemData[];
  partners: PartnerItem[];
  careers: CareerItem[];
}
