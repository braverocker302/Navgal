"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Rocket,
  LayoutDashboard,
  Sparkles,
  Compass,
  Cpu,
  Flame,
  Globe,
  Radio,
  GraduationCap,
  FolderGit2,
  Users,
  Newspaper,
  Image as ImageIcon,
  Handshake,
  Briefcase,
  FolderOpen,
  Mail,
  Sliders,
  ShieldCheck,
  History,
  LogOut,
  Save,
  Plus,
  Trash2,
  Upload,
  Search,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";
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
  ContactSubmission,
  AdminAuditLog,
  NavRocketStatus,
  ContentStatus,
} from "@/types/cms";

type AdminTab =
  | "overview"
  | "hero"
  | "mission"
  | "about"
  | "nav-programs"
  | "technology"
  | "research"
  | "orbital"
  | "mission-control"
  | "education"
  | "projects"
  | "team"
  | "news"
  | "gallery"
  | "partners"
  | "careers"
  | "media"
  | "inquiries"
  | "settings"
  | "security"
  | "audit";

const NAV_STATUS_OPTIONS: NavRocketStatus[] = [
  "PLANNED",
  "R&D",
  "IN DEVELOPMENT",
  "TESTING",
  "LAUNCHING SOON",
  "ACTIVE",
  "COMPLETED",
  "COMING SOON",
  "ARCHIVED",
];

const CONTENT_STATUS_OPTIONS: ContentStatus[] = ["DRAFT", "PUBLISHED", "ARCHIVED"];

export default function AdminConsolePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [adminUser, setAdminUser] = useState<{ email: string; full_name?: string } | null>(null);

  // CMS State datasets
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_CMS_SEED.site_settings);
  const [hero, setHero] = useState<HeroContent>(INITIAL_CMS_SEED.hero);
  const [mission, setMission] = useState<MissionVisionContent>(INITIAL_CMS_SEED.missions);
  const [about, setAbout] = useState<AboutContent>(INITIAL_CMS_SEED.about);
  const [navPrograms, setNavPrograms] = useState<NavProgramItem[]>(INITIAL_CMS_SEED.nav_programs);
  const [technologies, setTechnologies] = useState<TechnologyItem[]>(INITIAL_CMS_SEED.technologies);
  const [research, setResearch] = useState<ResearchItem[]>(INITIAL_CMS_SEED.research);
  const [orbital, setOrbital] = useState<OrbitalSustainabilityContent>(INITIAL_CMS_SEED.orbital_sustainability);
  const [missionControl, setMissionControl] = useState<MissionControlContent>(INITIAL_CMS_SEED.mission_control);
  const [education, setEducation] = useState<EducationItem[]>(INITIAL_CMS_SEED.education_programs);
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_CMS_SEED.projects);
  const [team, setTeam] = useState<TeamMemberItem[]>(INITIAL_CMS_SEED.team_members);
  const [news, setNews] = useState<NewsPostItem[]>(INITIAL_CMS_SEED.news_posts);
  const [gallery, setGallery] = useState<GalleryItemData[]>(INITIAL_CMS_SEED.gallery_items);
  const [partners, setPartners] = useState<PartnerItem[]>(INITIAL_CMS_SEED.partners);
  const [careers, setCareers] = useState<CareerItem[]>(INITIAL_CMS_SEED.careers);
  const [inquiries, setInquiries] = useState<ContactSubmission[]>([]);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>([]);
  const [mediaList, setMediaList] = useState<Array<{ name: string; file_url: string; file_type: string }>>([]);

  // Change Password state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  // Load session & initial data
  const fetchData = useCallback(async () => {
    try {
      const stored = localStorage.getItem("navgal_admin_user");
      if (stored) {
        setAdminUser(JSON.parse(stored));
      }

      // Fetch dynamic content from API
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
        resInquiries,
        resAudit,
        resMedia,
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
        fetch("/api/admin/content/inquiries").then((r) => r.json()),
        fetch("/api/admin/content/audit").then((r) => r.json()),
        fetch("/api/admin/media").then((r) => r.json()),
      ]);

      if (resSettings.status === "fulfilled" && resSettings.value.data) setSettings(resSettings.value.data);
      if (resHero.status === "fulfilled" && resHero.value.data) setHero(resHero.value.data);
      if (resMissions.status === "fulfilled" && resMissions.value.data) setMission(resMissions.value.data);
      if (resAbout.status === "fulfilled" && resAbout.value.data) setAbout(resAbout.value.data);
      if (resNav.status === "fulfilled" && resNav.value.data?.length) setNavPrograms(resNav.value.data);
      if (resTech.status === "fulfilled" && resTech.value.data?.length) setTechnologies(resTech.value.data);
      if (resResearch.status === "fulfilled" && resResearch.value.data?.length) setResearch(resResearch.value.data);
      if (resOrbital.status === "fulfilled" && resOrbital.value.data) setOrbital(resOrbital.value.data);
      if (resMC.status === "fulfilled" && resMC.value.data) setMissionControl(resMC.value.data);
      if (resEdu.status === "fulfilled" && resEdu.value.data?.length) setEducation(resEdu.value.data);
      if (resProj.status === "fulfilled" && resProj.value.data?.length) setProjects(resProj.value.data);
      if (resTeam.status === "fulfilled" && resTeam.value.data?.length) setTeam(resTeam.value.data);
      if (resNews.status === "fulfilled" && resNews.value.data?.length) setNews(resNews.value.data);
      if (resGallery.status === "fulfilled" && resGallery.value.data?.length) setGallery(resGallery.value.data);
      if (resPartners.status === "fulfilled" && resPartners.value.data?.length) setPartners(resPartners.value.data);
      if (resCareers.status === "fulfilled" && resCareers.value.data?.length) setCareers(resCareers.value.data);
      if (resInquiries.status === "fulfilled" && resInquiries.value.data) setInquiries(resInquiries.value.data);
      if (resAudit.status === "fulfilled" && resAudit.value.data) setAuditLogs(resAudit.value.data);
      if (resMedia.status === "fulfilled" && resMedia.value.media) setMediaList(resMedia.value.media);
    } catch (e) {
      console.warn("Using local fallback CMS state:", e);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Generic Save Handler
  const handleSaveSection = async (section: string, payload: unknown) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/content/${section}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      showToast("success", `Successfully updated ${section.replace("-", " ")}!`);
      fetchData();
    } catch (err: unknown) {
      showToast("error", err instanceof Error ? err.message : "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  // Delete Item Handler
  const handleDeleteItem = async (section: string, id: string | undefined, index: number, list: unknown[], setter: (v: any) => void) => {
    if (!confirm("Are you sure you want to delete this item? This action cannot be undone.")) return;

    if (id) {
      try {
        const res = await fetch(`/api/admin/content/${section}?id=${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Delete failed");
        showToast("success", "Item deleted.");
      } catch (err: unknown) {
        showToast("error", err instanceof Error ? err.message : "Failed to delete item");
        return;
      }
    }
    const updated = list.filter((_, i) => i !== index);
    setter(updated);
  };

  // File Upload Helper
  const handleFileUpload = async (file: File, category = "General") => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("category", category);

    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      showToast("success", `Uploaded ${file.name} successfully!`);
      fetchData();
      return data.url;
    } catch (err: unknown) {
      showToast("error", err instanceof Error ? err.message : "Upload failed.");
      return null;
    }
  };

  // Logout Handler
  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    localStorage.removeItem("navgal_admin_user");
    router.push("/admin-console-x7k9/login");
  };

  // Change Password Handler
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Password update failed.");
      showToast("success", "Password updated successfully!");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: unknown) {
      showToast("error", err instanceof Error ? err.message : "Failed to update password.");
    } finally {
      setSaving(false);
    }
  };

  // Navigation tabs definition
  const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
    { id: "hero", label: "Hero & Branding", icon: Sparkles },
    { id: "mission", label: "Mission & Vision", icon: Compass },
    { id: "about", label: "About Navgal", icon: Globe },
    { id: "nav-programs", label: "NAV Rocket Program", icon: Rocket },
    { id: "technology", label: "Technology & Systems", icon: Cpu },
    { id: "research", label: "Research & Development", icon: Flame },
    { id: "orbital", label: "Orbital Sustainability", icon: Radio },
    { id: "mission-control", label: "Mission Control", icon: Sliders },
    { id: "education", label: "Education & Outreach", icon: GraduationCap },
    { id: "projects", label: "Projects & Milestones", icon: FolderGit2 },
    { id: "team", label: "Team Members", icon: Users },
    { id: "news", label: "News & Releases", icon: Newspaper },
    { id: "gallery", label: "Media Gallery", icon: ImageIcon },
    { id: "partners", label: "Partners", icon: Handshake },
    { id: "careers", label: "Careers & Jobs", icon: Briefcase },
    { id: "media", label: "Media Library", icon: FolderOpen },
    { id: "inquiries", label: "Contact Inquiries", icon: Mail },
    { id: "settings", label: "Global Settings", icon: Sliders },
    { id: "security", label: "Security & Password", icon: ShieldCheck },
    { id: "audit", label: "Audit Logs", icon: History },
  ];

  return (
    <div className="flex h-screen bg-[#05070B] overflow-hidden">
      {/* Toast Alert */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl transition-all animate-fade-in ${
            toast.type === "success"
              ? "bg-[#D6A84F]/10 border-[#D6A84F]/40 text-[#F2F5F7]"
              : "bg-[#D85C32]/10 border-[#D85C32]/40 text-[#F2F5F7]"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#D6A84F]" />
          ) : (
            <AlertCircle className="w-5 h-5 text-[#D85C32]" />
          )}
          <span className="text-xs font-mono">{toast.message}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#0B1220]/90 border-r border-[#F2F5F7]/10 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo & Header */}
          <div className="p-5 border-b border-[#F2F5F7]/10">
            <div className="relative w-36 h-9 mb-2">
              <Image
                src="/assets/branding/Primary Logo.png"
                alt="Navgal"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D6A84F] animate-pulse" />
              <span className="text-[10px] font-mono text-[#D6A84F] tracking-widest uppercase">
                Admin Console
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-170px)] custom-scrollbar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-mono transition-all text-left cursor-pointer ${
                    isActive
                      ? "bg-[#D6A84F]/15 text-[#D6A84F] border border-[#D6A84F]/30 font-semibold"
                      : "text-[#9AA6B2] hover:text-[#F2F5F7] hover:bg-[#111A26]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer / User Session / Logout */}
        <div className="p-4 border-t border-[#F2F5F7]/10 bg-[#05070B]/50 flex items-center justify-between">
          <div className="truncate pr-2">
            <p className="text-xs font-semibold text-[#F2F5F7] truncate">
              {adminUser?.full_name || "Administrator"}
            </p>
            <p className="text-[10px] font-mono text-[#9AA6B2]/60 truncate">
              {adminUser?.email || "admin@navgal"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="p-2 text-[#9AA6B2] hover:text-[#D85C32] hover:bg-[#D85C32]/10 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#05070B]">
        {/* Top Bar */}
        <header className="h-16 border-b border-[#F2F5F7]/10 bg-[#0B1220]/60 backdrop-blur-md px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-base font-heading font-semibold text-[#F2F5F7] capitalize">
              {activeTab.replace("-", " ")}
            </h1>
            <span className="text-xs font-mono text-[#9AA6B2]">
              // CMS Management
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* View live site */}
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-[#9AA6B2] hover:text-[#D6A84F] border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 px-3 py-1.5 rounded-lg bg-[#111A26] transition-all"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Tab Content Container */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {/* ================================================================= */}
          {/* 1. OVERVIEW DASHBOARD */}
          {/* ================================================================= */}
          {activeTab === "overview" && (
            <div className="space-y-8 max-w-6xl">
              {/* Quick stats cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                <div className="p-5 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10">
                  <div className="flex items-center justify-between text-[#D6A84F] mb-2">
                    <Rocket className="w-5 h-5" />
                    <span className="text-[10px] font-mono uppercase tracking-wider">NAV Fleet</span>
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#F2F5F7]">{navPrograms.length}</div>
                  <p className="text-xs text-[#9AA6B2] mt-1">NAV-1, NAV-2, NAV-3 Vehicles</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10">
                  <div className="flex items-center justify-between text-[#D6A84F] mb-2">
                    <Users className="w-5 h-5" />
                    <span className="text-[10px] font-mono uppercase tracking-wider">Team</span>
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#F2F5F7]">{team.length}</div>
                  <p className="text-xs text-[#9AA6B2] mt-1">Active Aerospace Team Members</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10">
                  <div className="flex items-center justify-between text-[#D6A84F] mb-2">
                    <Briefcase className="w-5 h-5" />
                    <span className="text-[10px] font-mono uppercase tracking-wider">Careers</span>
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#F2F5F7]">{careers.length}</div>
                  <p className="text-xs text-[#9AA6B2] mt-1">Open Engineering Positions</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10">
                  <div className="flex items-center justify-between text-[#D6A84F] mb-2">
                    <Mail className="w-5 h-5" />
                    <span className="text-[10px] font-mono uppercase tracking-wider">Inquiries</span>
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#F2F5F7]">{inquiries.length}</div>
                  <p className="text-xs text-[#9AA6B2] mt-1">Website Contact Submissions</p>
                </div>
              </div>

              {/* Mission Control Live Status Card */}
              <div className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-4">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                      Current Mission Readiness
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      {missionControl.current_mission}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab("mission-control")}
                    className="text-xs font-mono text-[#D6A84F] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Manage Mission Control</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#111A26] border border-[#F2F5F7]/5">
                    <span className="text-[10px] font-mono text-[#9AA6B2] uppercase">NAV-1 Status</span>
                    <p className="text-xs font-mono text-[#D6A84F] font-semibold mt-1">{missionControl.nav1_status}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#111A26] border border-[#F2F5F7]/5">
                    <span className="text-[10px] font-mono text-[#9AA6B2] uppercase">Propulsion</span>
                    <p className="text-xs font-mono text-[#F2F5F7] font-semibold mt-1">{missionControl.propulsion_status}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#111A26] border border-[#F2F5F7]/5">
                    <span className="text-[10px] font-mono text-[#9AA6B2] uppercase">Telemetry</span>
                    <p className="text-xs font-mono text-[#F2F5F7] font-semibold mt-1">{missionControl.telemetry_status}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#111A26] border border-[#F2F5F7]/5">
                    <span className="text-[10px] font-mono text-[#9AA6B2] uppercase">Next Milestone</span>
                    <p className="text-xs font-mono text-[#F2F5F7] font-semibold mt-1 truncate">{missionControl.next_milestone}</p>
                  </div>
                </div>
              </div>

              {/* Quick Jump Grid */}
              <div>
                <h3 className="font-heading text-sm font-semibold text-[#F2F5F7] mb-4">
                  Quick CMS Managers
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { id: "hero" as AdminTab, label: "Edit Hero Headline", icon: Sparkles },
                    { id: "team" as AdminTab, label: "Manage Team Members", icon: Users },
                    { id: "nav-programs" as AdminTab, label: "Update NAV Statuses", icon: Rocket },
                    { id: "news" as AdminTab, label: "Post News Release", icon: Newspaper },
                    { id: "gallery" as AdminTab, label: "Upload Gallery Media", icon: ImageIcon },
                    { id: "careers" as AdminTab, label: "Post Open Roles", icon: Briefcase },
                    { id: "media" as AdminTab, label: "Media Library", icon: FolderOpen },
                    { id: "security" as AdminTab, label: "Change Password", icon: ShieldCheck },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className="p-4 rounded-xl bg-[#0B1220] border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 hover:bg-[#111A26] transition-all text-left flex items-center gap-3 cursor-pointer group"
                      >
                        <Icon className="w-5 h-5 text-[#D6A84F] group-hover:scale-110 transition-transform" />
                        <span className="text-xs font-mono text-[#F2F5F7] group-hover:text-[#D6A84F]">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 2. HERO & BRANDING CMS */}
          {/* ================================================================= */}
          {activeTab === "hero" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                      Hero Section Content
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Controls the main landing viewport, headline, telemetry badge, and video assets.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("hero", hero)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Eyebrow Kicker Text
                    </label>
                    <input
                      type="text"
                      value={hero.eyebrow}
                      onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Main Headline
                    </label>
                    <input
                      type="text"
                      value={hero.title}
                      onChange={(e) => setHero({ ...hero, title: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Highlighted Word / Phrase (Gold Accent)
                    </label>
                    <input
                      type="text"
                      value={hero.highlight_word}
                      onChange={(e) => setHero({ ...hero, highlight_word: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Telemetry Kicker Badge
                    </label>
                    <input
                      type="text"
                      value={hero.telemetry_badge}
                      onChange={(e) => setHero({ ...hero, telemetry_badge: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Hero Description / Subtitle
                    </label>
                    <textarea
                      rows={3}
                      value={hero.description}
                      onChange={(e) => setHero({ ...hero, description: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Primary CTA Text
                    </label>
                    <input
                      type="text"
                      value={hero.primary_cta_text}
                      onChange={(e) => setHero({ ...hero, primary_cta_text: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Primary CTA URL / Anchor
                    </label>
                    <input
                      type="text"
                      value={hero.primary_cta_url}
                      onChange={(e) => setHero({ ...hero, primary_cta_url: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Secondary CTA Text
                    </label>
                    <input
                      type="text"
                      value={hero.secondary_cta_text}
                      onChange={(e) => setHero({ ...hero, secondary_cta_text: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Secondary CTA URL / Anchor
                    </label>
                    <input
                      type="text"
                      value={hero.secondary_cta_url}
                      onChange={(e) => setHero({ ...hero, secondary_cta_url: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div className="md:col-span-2 border-t border-[#F2F5F7]/10 pt-4">
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Logo Reveal Intro Video URL / Path
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={hero.logo_reveal_video_url}
                        onChange={(e) => setHero({ ...hero, logo_reveal_video_url: e.target.value })}
                        className="flex-1 bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                      />
                      <label className="px-4 py-2 bg-[#111A26] hover:bg-[#111A26]/80 border border-[#F2F5F7]/10 rounded-lg text-xs font-mono text-[#D6A84F] cursor-pointer flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Video</span>
                        <input
                          type="file"
                          accept="video/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const url = await handleFileUpload(file, "Branding");
                              if (url) setHero({ ...hero, logo_reveal_video_url: url });
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 3. MISSION & VISION CMS */}
          {/* ================================================================= */}
          {activeTab === "mission" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                      Mission & Vision Statements
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Core aerospace purpose and guiding principles.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("missions", mission)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                    Official Mission Statement
                  </label>
                  <textarea
                    rows={4}
                    value={mission.mission_text}
                    onChange={(e) => setMission({ ...mission, mission_text: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                    Official Vision Statement
                  </label>
                  <textarea
                    rows={4}
                    value={mission.vision_text}
                    onChange={(e) => setMission({ ...mission, vision_text: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 4. ABOUT CMS */}
          {/* ================================================================= */}
          {activeTab === "about" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                      About Navgal
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Company overview, engineering philosophy, and long-term roadmap.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("about", about)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                    Section Title
                  </label>
                  <input
                    type="text"
                    value={about.title}
                    onChange={(e) => setAbout({ ...about, title: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                    Company Description
                  </label>
                  <textarea
                    rows={3}
                    value={about.description}
                    onChange={(e) => setAbout({ ...about, description: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                    Engineering Philosophy
                  </label>
                  <textarea
                    rows={3}
                    value={about.philosophy}
                    onChange={(e) => setAbout({ ...about, philosophy: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                    Why Navgal Exists
                  </label>
                  <textarea
                    rows={3}
                    value={about.why_navgal}
                    onChange={(e) => setAbout({ ...about, why_navgal: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                    Long-Term Direction
                  </label>
                  <textarea
                    rows={3}
                    value={about.long_term_direction}
                    onChange={(e) => setAbout({ ...about, long_term_direction: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 5. NAV ROCKET PROGRAM CMS */}
          {/* ================================================================= */}
          {activeTab === "nav-programs" && (
            <div className="space-y-6 max-w-5xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                    NAV Vehicle Fleet (NAV-1, NAV-2, NAV-3)
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Manage statuses, loading progress visualization, 3D assets, and specs for all vehicles.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {navPrograms.map((nav, index) => (
                  <div key={nav.slug} className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                    <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[#D6A84F]/10 border border-[#D6A84F]/30 flex items-center justify-center font-mono font-bold text-xs text-[#D6A84F]">
                          0{index + 1}
                        </span>
                        <div>
                          <h4 className="font-heading font-semibold text-sm text-[#F2F5F7]">{nav.name}</h4>
                          <span className="text-xs text-[#9AA6B2] font-mono">{nav.vehicle_type}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Status selector */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-[#9AA6B2]">Status:</span>
                          <select
                            value={nav.status}
                            onChange={(e) => {
                              const updated = [...navPrograms];
                              const newStatus = e.target.value as NavRocketStatus;
                              updated[index].status = newStatus;
                              updated[index].status_label = newStatus;
                              setNavPrograms(updated);
                            }}
                            className="bg-[#111A26] border border-[#D6A84F]/40 text-[#D6A84F] text-xs font-mono rounded-lg px-3 py-1.5 outline-none font-bold"
                          >
                            {NAV_STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#0B1220] text-[#F2F5F7]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <button
                          onClick={() => handleSaveSection("nav-programs", nav)}
                          disabled={saving}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer"
                        >
                          <Save className="w-3 h-3" />
                          <span>Save {nav.name}</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Vehicle Description</label>
                        <textarea
                          rows={2}
                          value={nav.description}
                          onChange={(e) => {
                            const updated = [...navPrograms];
                            updated[index].description = e.target.value;
                            setNavPrograms(updated);
                          }}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Development Information</label>
                        <textarea
                          rows={2}
                          value={nav.development_info}
                          onChange={(e) => {
                            const updated = [...navPrograms];
                            updated[index].development_info = e.target.value;
                            setNavPrograms(updated);
                          }}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Next Milestone</label>
                        <input
                          type="text"
                          value={nav.next_milestone}
                          onChange={(e) => {
                            const updated = [...navPrograms];
                            updated[index].next_milestone = e.target.value;
                            setNavPrograms(updated);
                          }}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                        />
                      </div>

                      {/* Loading/Progress visualization inputs */}
                      <div className="md:col-span-2 p-4 rounded-xl bg-[#111A26] border border-[#F2F5F7]/5 space-y-3">
                        <span className="text-xs font-mono text-[#D6A84F] font-semibold">
                          Progress & Readiness Metrics (0-100%)
                        </span>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] font-mono text-[#9AA6B2] mb-1">Propulsion Progress ({nav.progress_propulsion}%)</label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={nav.progress_propulsion}
                              onChange={(e) => {
                                const updated = [...navPrograms];
                                updated[index].progress_propulsion = parseInt(e.target.value, 10);
                                setNavPrograms(updated);
                              }}
                              className="w-full accent-[#D6A84F]"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono text-[#9AA6B2] mb-1">Systems Progress ({nav.progress_systems}%)</label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={nav.progress_systems}
                              onChange={(e) => {
                                const updated = [...navPrograms];
                                updated[index].progress_systems = parseInt(e.target.value, 10);
                                setNavPrograms(updated);
                              }}
                              className="w-full accent-[#D6A84F]"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-mono text-[#9AA6B2] mb-1">Avionics Progress ({nav.progress_avionics}%)</label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={nav.progress_avionics}
                              onChange={(e) => {
                                const updated = [...navPrograms];
                                updated[index].progress_avionics = parseInt(e.target.value, 10);
                                setNavPrograms(updated);
                              }}
                              className="w-full accent-[#D6A84F]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* 3D GLB Model Slot */}
                      <div className="md:col-span-2">
                        <label className="block text-xs font-mono text-[#9AA6B2] mb-1">
                          Official 3D GLB Model Asset URL (Optional: Leave empty for procedural model)
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="/assets/models/NAV-1.glb or https://..."
                            value={nav.model_3d_url || ""}
                            onChange={(e) => {
                              const updated = [...navPrograms];
                              updated[index].model_3d_url = e.target.value;
                              setNavPrograms(updated);
                            }}
                            className="flex-1 bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] font-mono outline-none"
                          />
                          <label className="px-3 py-1.5 bg-[#111A26] border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 rounded-lg text-xs font-mono text-[#D6A84F] cursor-pointer flex items-center gap-1">
                            <Upload className="w-3 h-3" />
                            <span>Upload .glb</span>
                            <input
                              type="file"
                              accept=".glb,.gltf"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  const url = await handleFileUpload(file, "3D Models");
                                  if (url) {
                                    const updated = [...navPrograms];
                                    updated[index].model_3d_url = url;
                                    setNavPrograms(updated);
                                  }
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 6. TEAM CMS (Seeded with 8 members) */}
          {/* ================================================================= */}
          {activeTab === "team" && (
            <div className="space-y-6 max-w-5xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                    Aerospace Team Members
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Pre-seeded with official Navgal team. Add, edit, upload portraits, or change roles.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const newMember: TeamMemberItem = {
                      name: "New Member",
                      role: "Aerospace Engineer",
                      department: "Engineering",
                      display_order: team.length + 1,
                      status: "PUBLISHED",
                    };
                    setTeam([...team, newMember]);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Team Member</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {team.map((member, index) => (
                  <div
                    key={member.id || `team-${index}`}
                    className="p-5 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-4 relative"
                  >
                    <div className="flex items-start gap-4">
                      {/* Photo preview / upload */}
                      <div className="w-20 h-24 relative rounded-xl overflow-hidden bg-[#111A26] border border-[#F2F5F7]/10 shrink-0 flex items-center justify-center">
                        {member.photo_url ? (
                          <Image
                            src={member.photo_url}
                            alt={member.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <Users className="w-8 h-8 text-[#9AA6B2]/40" />
                        )}
                        <label className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex flex-col items-center justify-center text-[9px] font-mono text-[#F2F5F7] cursor-pointer transition-opacity">
                          <Upload className="w-3.5 h-3.5 mb-1 text-[#D6A84F]" />
                          <span>Change</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const url = await handleFileUpload(file, "Team");
                                if (url) {
                                  const updated = [...team];
                                  updated[index].photo_url = url;
                                  setTeam(updated);
                                }
                              }
                            }}
                          />
                        </label>
                      </div>

                      {/* Inputs */}
                      <div className="flex-1 space-y-2.5">
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => {
                            const updated = [...team];
                            updated[index].name = e.target.value;
                            setTeam(updated);
                          }}
                          placeholder="Member Full Name"
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#F2F5F7] outline-none"
                        />
                        <input
                          type="text"
                          value={member.role}
                          onChange={(e) => {
                            const updated = [...team];
                            updated[index].role = e.target.value;
                            setTeam(updated);
                          }}
                          placeholder="Role (e.g. Founder & CEO)"
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2.5 py-1 text-xs text-[#D6A84F] font-mono outline-none"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={member.department}
                            onChange={(e) => {
                              const updated = [...team];
                              updated[index].department = e.target.value;
                              setTeam(updated);
                            }}
                            placeholder="Department"
                            className="w-1/2 bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2.5 py-1 text-[11px] text-[#9AA6B2] outline-none font-mono"
                          />
                          <select
                            value={member.status}
                            onChange={(e) => {
                              const updated = [...team];
                              updated[index].status = e.target.value as ContentStatus;
                              setTeam(updated);
                            }}
                            className="w-1/2 bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2.5 py-1 text-[11px] text-[#9AA6B2] outline-none font-mono"
                          >
                            {CONTENT_STATUS_OPTIONS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F2F5F7]/5 pt-3">
                      <span className="text-[10px] font-mono text-[#9AA6B2]/60">
                        Display Order: #{member.display_order}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDeleteItem("team", member.id, index, team, setTeam)}
                          className="text-xs text-[#D85C32] hover:bg-[#D85C32]/10 p-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleSaveSection("team", member)}
                          disabled={saving}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-[11px] font-semibold cursor-pointer"
                        >
                          <Save className="w-3 h-3" />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 7. NEWS CMS */}
          {/* ================================================================= */}
          {activeTab === "news" && (
            <div className="space-y-6 max-w-5xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                    News Releases & Mission Updates
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Post milestones, press releases, and test firing reports.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const newArticle: NewsPostItem = {
                      title: "New Aerospace Milestone",
                      slug: `milestone-${Date.now()}`,
                      excerpt: "Brief summary of the engineering achievement.",
                      content: "Full detailed milestone report and flight data analysis.",
                      category: "Milestone",
                      author: "Navgal Media",
                      published_date: new Date().toISOString().split("T")[0],
                      is_featured: false,
                      status: "DRAFT",
                    };
                    setNews([newArticle, ...news]);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New News Post</span>
                </button>
              </div>

              <div className="space-y-5">
                {news.map((item, index) => (
                  <div key={item.slug} className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-[#D6A84F] font-bold">
                          [{item.category.toUpperCase()}]
                        </span>
                        <span className="text-xs font-mono text-[#9AA6B2]">{item.published_date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={item.status}
                          onChange={(e) => {
                            const updated = [...news];
                            updated[index].status = e.target.value as ContentStatus;
                            setNews(updated);
                          }}
                          className="bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2.5 py-1 text-xs text-[#9AA6B2] font-mono outline-none"
                        >
                          {CONTENT_STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleDeleteItem("news", item.id, index, news, setNews)}
                          className="text-xs text-[#D85C32] hover:bg-[#D85C32]/10 p-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleSaveSection("news", item)}
                          disabled={saving}
                          className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer"
                        >
                          <Save className="w-3 h-3" />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const updated = [...news];
                          updated[index].title = e.target.value;
                          setNews(updated);
                        }}
                        placeholder="Article Title"
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-sm font-semibold text-[#F2F5F7] outline-none"
                      />
                      <textarea
                        rows={2}
                        value={item.excerpt}
                        onChange={(e) => {
                          const updated = [...news];
                          updated[index].excerpt = e.target.value;
                          setNews(updated);
                        }}
                        placeholder="Short Excerpt"
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#9AA6B2] outline-none"
                      />
                      <textarea
                        rows={4}
                        value={item.content}
                        onChange={(e) => {
                          const updated = [...news];
                          updated[index].content = e.target.value;
                          setNews(updated);
                        }}
                        placeholder="Full Article Content"
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none font-mono"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 8. GALLERY CMS */}
          {/* ================================================================= */}
          {activeTab === "gallery" && (
            <div className="space-y-6 max-w-5xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                    Media Gallery Items
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Manage propulsion test videos, vehicle images, and launch assets.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const newItem: GalleryItemData = {
                      title: "New Propulsion Test Footage",
                      type: "video",
                      category: "Testing",
                      src: "/assets/gallery/video-1.mp4",
                      aspect: "wide",
                      description: "High-cadence ground test operations.",
                      display_order: gallery.length + 1,
                      status: "PUBLISHED",
                    };
                    setGallery([...gallery, newItem]);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Gallery Item</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {gallery.map((item, index) => (
                  <div key={item.id || `gal-${index}`} className="p-5 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-3">
                      <span className="text-xs font-mono text-[#D6A84F] font-bold uppercase">
                        {item.type} // {item.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleDeleteItem("gallery", item.id, index, gallery, setGallery)}
                          className="text-xs text-[#D85C32] hover:bg-[#D85C32]/10 p-1 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleSaveSection("gallery", item)}
                          disabled={saving}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer"
                        >
                          <Save className="w-3 h-3" />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const updated = [...gallery];
                          updated[index].title = e.target.value;
                          setGallery(updated);
                        }}
                        placeholder="Item Title"
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#F2F5F7] outline-none"
                      />

                      <div className="flex gap-2">
                        <select
                          value={item.type}
                          onChange={(e) => {
                            const updated = [...gallery];
                            updated[index].type = e.target.value as "video" | "image";
                            setGallery(updated);
                          }}
                          className="w-1/2 bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2 py-1 text-xs text-[#9AA6B2] font-mono outline-none"
                        >
                          <option value="video">Video</option>
                          <option value="image">Image</option>
                        </select>

                        <input
                          type="text"
                          value={item.category}
                          onChange={(e) => {
                            const updated = [...gallery];
                            updated[index].category = e.target.value;
                            setGallery(updated);
                          }}
                          placeholder="Category"
                          className="w-1/2 bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2 py-1 text-xs text-[#9AA6B2] font-mono outline-none"
                        />
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={item.src}
                          onChange={(e) => {
                            const updated = [...gallery];
                            updated[index].src = e.target.value;
                            setGallery(updated);
                          }}
                          placeholder="Media Source URL / Path"
                          className="flex-1 bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2 py-1 text-xs text-[#9AA6B2] font-mono outline-none"
                        />
                        <label className="px-2.5 py-1 bg-[#111A26] border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 rounded-lg text-xs font-mono text-[#D6A84F] cursor-pointer flex items-center gap-1">
                          <Upload className="w-3 h-3" />
                          <input
                            type="file"
                            accept={item.type === "video" ? "video/*" : "image/*"}
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const url = await handleFileUpload(file, "Gallery");
                                if (url) {
                                  const updated = [...gallery];
                                  updated[index].src = url;
                                  setGallery(updated);
                                }
                              }
                            }}
                          />
                        </label>
                      </div>

                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) => {
                          const updated = [...gallery];
                          updated[index].description = e.target.value;
                          setGallery(updated);
                        }}
                        placeholder="Description"
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2.5 py-1 text-xs text-[#9AA6B2] outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 9. CAREERS CMS */}
          {/* ================================================================= */}
          {activeTab === "careers" && (
            <div className="space-y-6 max-w-5xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                    Careers & Open Positions
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Post aerospace engineering, avionics, and flight software openings.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const newJob: CareerItem = {
                      title: "Aerospace Propulsion Engineer",
                      department: "Engineering",
                      location: "Tamil Nadu, India",
                      type: "Full-Time",
                      experience: "2+ Years",
                      description: "Lead combustion chamber modeling and hot fire test sequences.",
                      requirements: ["Degree in Aerospace/Mechanical", "CFD & CAD proficiency"],
                      status: "PUBLISHED",
                      display_order: careers.length + 1,
                    };
                    setCareers([...careers, newJob]);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Job Opening</span>
                </button>
              </div>

              <div className="space-y-5">
                {careers.map((job, index) => (
                  <div key={job.id || `job-${index}`} className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-3">
                      <span className="text-xs font-mono text-[#D6A84F] font-bold">
                        {job.department} // {job.type}
                      </span>
                      <div className="flex items-center gap-2">
                        <select
                          value={job.status}
                          onChange={(e) => {
                            const updated = [...careers];
                            updated[index].status = e.target.value as ContentStatus;
                            setCareers(updated);
                          }}
                          className="bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-2.5 py-1 text-xs text-[#9AA6B2] font-mono outline-none"
                        >
                          {CONTENT_STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleDeleteItem("careers", job.id, index, careers, setCareers)}
                          className="text-xs text-[#D85C32] hover:bg-[#D85C32]/10 p-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleSaveSection("careers", job)}
                          disabled={saving}
                          className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer"
                        >
                          <Save className="w-3 h-3" />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Job Title</label>
                        <input
                          type="text"
                          value={job.title}
                          onChange={(e) => {
                            const updated = [...careers];
                            updated[index].title = e.target.value;
                            setCareers(updated);
                          }}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Location</label>
                        <input
                          type="text"
                          value={job.location}
                          onChange={(e) => {
                            const updated = [...careers];
                            updated[index].location = e.target.value;
                            setCareers(updated);
                          }}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Job Description</label>
                        <textarea
                          rows={2}
                          value={job.description}
                          onChange={(e) => {
                            const updated = [...careers];
                            updated[index].description = e.target.value;
                            setCareers(updated);
                          }}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 10. MISSION CONTROL CMS */}
          {/* ================================================================= */}
          {activeTab === "mission-control" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                      Mission Control & Launch Telemetry Status
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Configure active mission goals, vehicle readiness statuses, and countdown target date.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("mission-control", missionControl)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">Current Active Mission</label>
                    <input
                      type="text"
                      value={missionControl.current_mission}
                      onChange={(e) => setMissionControl({ ...missionControl, current_mission: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">Current Mission Objective</label>
                    <textarea
                      rows={2}
                      value={missionControl.current_objective}
                      onChange={(e) => setMissionControl({ ...missionControl, current_objective: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">Target Launch Countdown (ISO Date/Time)</label>
                    <input
                      type="text"
                      value={missionControl.target_launch_date}
                      onChange={(e) => setMissionControl({ ...missionControl, target_launch_date: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#D6A84F] font-mono outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">Next Milestone</label>
                    <input
                      type="text"
                      value={missionControl.next_milestone}
                      onChange={(e) => setMissionControl({ ...missionControl, next_milestone: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">Propulsion Status</label>
                    <input
                      type="text"
                      value={missionControl.propulsion_status}
                      onChange={(e) => setMissionControl({ ...missionControl, propulsion_status: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">Avionics Status</label>
                    <input
                      type="text"
                      value={missionControl.avionics_status}
                      onChange={(e) => setMissionControl({ ...missionControl, avionics_status: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 11. CONTACT INQUIRIES INBOX */}
          {/* ================================================================= */}
          {activeTab === "inquiries" && (
            <div className="space-y-6 max-w-5xl">
              <div>
                <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                  Contact Form Submissions ({inquiries.length})
                </h3>
                <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                  Direct messages and mission inquiry transmissions sent via website.
                </p>
              </div>

              {inquiries.length === 0 ? (
                <div className="p-12 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 text-center">
                  <Mail className="w-8 h-8 text-[#9AA6B2]/40 mx-auto mb-3" />
                  <p className="text-sm font-mono text-[#9AA6B2]">No transmissions received yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq, idx) => (
                    <div key={inq.id || `inq-${idx}`} className="p-5 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-3">
                      <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-3">
                        <div>
                          <span className="text-sm font-bold text-[#F2F5F7]">{inq.name}</span>
                          <span className="text-xs text-[#D6A84F] font-mono ml-3">{inq.email}</span>
                        </div>
                        <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#111A26] text-[#9AA6B2]">
                          STATUS: {inq.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#F2F5F7] font-sans leading-relaxed">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* 12. SECURITY & CHANGE PASSWORD */}
          {/* ================================================================= */}
          {activeTab === "security" && (
            <div className="space-y-6 max-w-xl">
              <div className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="border-b border-[#F2F5F7]/10 pb-4">
                  <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                    Change Administrator Password
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Securely updates your Supabase authentication password.
                  </p>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      New Password (Minimum 8 characters)
                    </label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full py-2.5 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{saving ? "Updating..." : "Update Password"}</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 13. AUDIT LOGS */}
          {/* ================================================================= */}
          {activeTab === "audit" && (
            <div className="space-y-6 max-w-5xl">
              <div>
                <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                  Administrative Audit Trail
                </h3>
                <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                  Immutable record of all administrative updates, publications, and logins.
                </p>
              </div>

              {auditLogs.length === 0 ? (
                <div className="p-12 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 text-center font-mono text-xs text-[#9AA6B2]">
                  No audit entries recorded yet.
                </div>
              ) : (
                <div className="space-y-2">
                  {auditLogs.map((log) => (
                    <div
                      key={log.id}
                      className="p-3.5 rounded-xl bg-[#0B1220] border border-[#F2F5F7]/10 flex items-center justify-between text-xs font-mono"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-0.5 rounded bg-[#111A26] text-[#D6A84F] font-bold">
                          {log.action}
                        </span>
                        <span className="text-[#F2F5F7]">{log.content_type}</span>
                        <span className="text-[#9AA6B2]/60">by {log.user_email}</span>
                      </div>
                      <span className="text-[10px] text-[#9AA6B2]/40">
                        {new Date(log.created_at).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* 14. MEDIA LIBRARY */}
          {/* ================================================================= */}
          {activeTab === "media" && (
            <div className="space-y-6 max-w-5xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                    Media Asset Library
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Upload images, test footage videos, and 3D GLB rocket models.
                  </p>
                </div>
                <label className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Asset</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        await handleFileUpload(file, "General");
                      }
                    }}
                  />
                </label>
              </div>

              {mediaList.length === 0 ? (
                <div className="p-12 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 text-center font-mono text-xs text-[#9AA6B2]">
                  No custom uploaded assets found in storage yet.
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {mediaList.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-2">
                      <div className="aspect-video relative rounded-lg bg-[#111A26] overflow-hidden flex items-center justify-center">
                        <span className="text-[10px] font-mono text-[#D6A84F] uppercase">{m.file_type}</span>
                      </div>
                      <p className="text-xs font-mono text-[#F2F5F7] truncate">{m.name}</p>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(m.file_url);
                          showToast("success", "URL copied to clipboard!");
                        }}
                        className="w-full py-1 rounded bg-[#111A26] hover:bg-[#111A26]/80 text-[10px] font-mono text-[#9AA6B2] cursor-pointer"
                      >
                        Copy URL
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* 15. GLOBAL SETTINGS */}
          {/* ================================================================= */}
          {activeTab === "settings" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded-2xl bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#F2F5F7]">
                      Global Company & SEO Settings
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Company branding, social links, contact coordinates, and meta tags.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("settings", settings)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Company Name</label>
                    <input
                      type="text"
                      value={settings.company_name}
                      onChange={(e) => setSettings({ ...settings, company_name: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Tagline</label>
                    <input
                      type="text"
                      value={settings.tagline}
                      onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Contact Email</label>
                    <input
                      type="text"
                      value={settings.contact_email}
                      onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Headquarters Location</label>
                    <input
                      type="text"
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1">Footer Copyright Text</label>
                    <input
                      type="text"
                      value={settings.copyright}
                      onChange={(e) => setSettings({ ...settings, copyright: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1.5 text-xs text-[#F2F5F7] outline-none"
                    />
                  </div>

                  <div className="md:col-span-2 border-t border-[#F2F5F7]/10 pt-4 space-y-3">
                    <h4 className="text-xs font-mono text-[#D6A84F] font-semibold uppercase">Official Social Channels</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono text-[#9AA6B2] mb-1">LinkedIn URL</label>
                        <input
                          type="text"
                          value={settings.social_links?.linkedin || ""}
                          onChange={(e) => setSettings({
                            ...settings,
                            social_links: { ...settings.social_links, linkedin: e.target.value }
                          })}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1 text-xs text-[#F2F5F7] outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-[#9AA6B2] mb-1">Instagram URL</label>
                        <input
                          type="text"
                          value={settings.social_links?.instagram || ""}
                          onChange={(e) => setSettings({
                            ...settings,
                            social_links: { ...settings.social_links, instagram: e.target.value }
                          })}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1 text-xs text-[#F2F5F7] outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-[#9AA6B2] mb-1">GitHub URL</label>
                        <input
                          type="text"
                          value={settings.social_links?.github || ""}
                          onChange={(e) => setSettings({
                            ...settings,
                            social_links: { ...settings.social_links, github: e.target.value }
                          })}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1 text-xs text-[#F2F5F7] outline-none font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono text-[#9AA6B2] mb-1">Twitter / X URL</label>
                        <input
                          type="text"
                          value={settings.social_links?.twitter || ""}
                          onChange={(e) => setSettings({
                            ...settings,
                            social_links: { ...settings.social_links, twitter: e.target.value }
                          })}
                          className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded-lg px-3 py-1 text-xs text-[#F2F5F7] outline-none font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
