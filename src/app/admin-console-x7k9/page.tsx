"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Rocket,
  LayoutDashboard,
  Sparkles,
  Compass,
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
  Edit2,
  Calendar,
  Lock,
} from "lucide-react";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";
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

interface NavItemDef {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroupDef {
  group: string;
  items: NavItemDef[];
}

const NAV_GROUPS: NavGroupDef[] = [
  {
    group: "DASHBOARD",
    items: [{ id: "overview", label: "OVERVIEW", icon: LayoutDashboard }],
  },
  {
    group: "WEBSITE",
    items: [
      { id: "hero", label: "HERO", icon: Sparkles },
      { id: "mission", label: "MISSION & VISION", icon: Compass },
      { id: "about", label: "ABOUT", icon: Globe },
      { id: "nav-programs", label: "NAV PROGRAM", icon: Rocket },
      { id: "research", label: "R&D", icon: Flame },
      { id: "orbital", label: "ORBITAL SUSTAINABILITY", icon: Radio },
      { id: "mission-control", label: "MISSION CONTROL", icon: Sliders },
      { id: "education", label: "EDUCATION", icon: GraduationCap },
      { id: "projects", label: "PROJECTS", icon: FolderGit2 },
      { id: "team", label: "TEAM", icon: Users },
      { id: "news", label: "NEWS", icon: Newspaper },
      { id: "gallery", label: "GALLERY", icon: ImageIcon },
      { id: "partners", label: "PARTNERS", icon: Handshake },
      { id: "careers", label: "CAREERS", icon: Briefcase },
    ],
  },
  {
    group: "MEDIA",
    items: [{ id: "media", label: "MEDIA LIBRARY", icon: FolderOpen }],
  },
  {
    group: "COMMUNICATION",
    items: [{ id: "inquiries", label: "CONTACT SUBMISSIONS", icon: Mail }],
  },
  {
    group: "SYSTEM",
    items: [
      { id: "settings", label: "GLOBAL SETTINGS", icon: Sliders },
      { id: "security", label: "SECURITY", icon: ShieldCheck },
      { id: "audit", label: "AUDIT LOGS", icon: History },
    ],
  },
];

const NAV_STATUS_OPTIONS: NavRocketStatus[] = [
  "PLANNED",
  "R&D",
  "R&D IN PROGRESS",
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
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [adminUser, setAdminUser] = useState<{ email: string; full_name?: string } | null>(null);

  // CMS Datasets
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_CMS_SEED.site_settings);
  const [hero, setHero] = useState<HeroContent>(INITIAL_CMS_SEED.hero);
  const [mission, setMission] = useState<MissionVisionContent>(INITIAL_CMS_SEED.missions);
  const [about, setAbout] = useState<AboutContent>(INITIAL_CMS_SEED.about);
  const [navPrograms, setNavPrograms] = useState<NavProgramItem[]>(INITIAL_CMS_SEED.nav_programs);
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

  // Modal State for Edit / Add Collection Items
  const [editingItem, setEditingItem] = useState<{ section: string; data: any } | null>(null);

  // Security change password state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const showToast = useCallback((type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  }, []);

  // Fetch initial datasets
  useEffect(() => {
    const storedUser = localStorage.getItem("navgal_admin_user");
    if (storedUser) {
      try {
        setAdminUser(JSON.parse(storedUser));
      } catch {
        setAdminUser({ email: "admin@navgalaerospace.com", full_name: "Flight Director" });
      }
    } else {
      setAdminUser({ email: "admin@navgalaerospace.com", full_name: "Flight Director" });
    }

    async function loadAllContent() {
      try {
        const [
          resSettings,
          resHero,
          resMission,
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
          resInquiries,
          resAudit,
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
          fetch("/api/admin/content/inquiries").then((r) => r.json()),
          fetch("/api/admin/content/audit").then((r) => r.json()),
        ]);

        if (resSettings.status === "fulfilled" && resSettings.value.data) setSettings(resSettings.value.data);
        if (resHero.status === "fulfilled" && resHero.value.data) setHero(resHero.value.data);
        if (resMission.status === "fulfilled" && resMission.value.data) setMission(resMission.value.data);
        if (resAbout.status === "fulfilled" && resAbout.value.data) setAbout(resAbout.value.data);
        if (resNav.status === "fulfilled" && resNav.value.data?.length) setNavPrograms(resNav.value.data);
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
        if (resInquiries.status === "fulfilled" && Array.isArray(resInquiries.value.data)) setInquiries(resInquiries.value.data);
        if (resAudit.status === "fulfilled" && Array.isArray(resAudit.value.data)) setAuditLogs(resAudit.value.data);
      } catch (err) {
        console.warn("Failed to load some CMS datasets:", err);
      }
    }

    loadAllContent();
  }, []);

  // Save Singleton Section
  const handleSaveSection = async (section: string, payload: any) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/content/${section}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Failed to update ${section}`);
      showToast("success", `${section.toUpperCase()} updated successfully.`);
    } catch (err: unknown) {
      showToast("error", err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  };

  // Save Collection Item
  const handleSaveCollectionItem = async (section: string, item: any) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/content/${section}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save item failed.");

      // Update state locally
      const savedItem = data.data || item;
      const updateList = (prev: any[]) => {
        const index = prev.findIndex((p) => p.id === savedItem.id || (savedItem.slug && p.slug === savedItem.slug));
        if (index >= 0) {
          const next = [...prev];
          next[index] = savedItem;
          return next;
        }
        return [...prev, savedItem];
      };

      if (section === "nav-programs") setNavPrograms(updateList);
      if (section === "research") setResearch(updateList);
      if (section === "education") setEducation(updateList);
      if (section === "projects") setProjects(updateList);
      if (section === "team") setTeam(updateList);
      if (section === "news") setNews(updateList);
      if (section === "gallery") setGallery(updateList);
      if (section === "partners") setPartners(updateList);
      if (section === "careers") setCareers(updateList);

      setEditingItem(null);
      showToast("success", "Item saved successfully.");
    } catch (err: unknown) {
      showToast("error", err instanceof Error ? err.message : "Save item failed.");
    } finally {
      setSaving(false);
    }
  };

  // Delete Collection Item
  const handleDeleteItem = async (section: string, id?: string, slug?: string) => {
    if (!id && !slug) return;
    if (!confirm("Are you sure you want to delete this record?")) return;

    setSaving(true);
    try {
      const targetParam = id ? `id=${id}` : `id=${slug}`;
      const res = await fetch(`/api/admin/content/${section}?${targetParam}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Delete failed.");
      }

      const filterOut = (prev: any[]) => prev.filter((p) => (id ? p.id !== id : p.slug !== slug));
      if (section === "nav-programs") setNavPrograms(filterOut);
      if (section === "research") setResearch(filterOut);
      if (section === "education") setEducation(filterOut);
      if (section === "projects") setProjects(filterOut);
      if (section === "team") setTeam(filterOut);
      if (section === "news") setNews(filterOut);
      if (section === "gallery") setGallery(filterOut);
      if (section === "partners") setPartners(filterOut);
      if (section === "careers") setCareers(filterOut);

      showToast("success", "Item deleted.");
    } catch (err: unknown) {
      showToast("error", err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setSaving(false);
    }
  };

  // Upload File
  const handleFileUpload = async (file: File, folder = "general"): Promise<string | null> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    try {
      const res = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      showToast("success", "File uploaded successfully.");
      return data.url;
    } catch (err: unknown) {
      showToast("error", err instanceof Error ? err.message : "Upload error");
      return null;
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // Ignore
    }
    localStorage.removeItem("navgal_admin_user");
    router.push("/admin-console-x7k9/login");
  };

  // Change Password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast("error", "Passwords do not match.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword, confirmPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Password update failed.");
      showToast("success", "Password updated successfully.");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: unknown) {
      showToast("error", err instanceof Error ? err.message : "Failed to update password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#05070B] overflow-hidden">
      {/* Toast Alert */}
      {toast && (
        <div
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded border backdrop-blur-xl shadow-2xl transition-all animate-fade-in ${
            toast.type === "success"
              ? "bg-[#D6A84F]/10 border-[#D6A84F]/40 text-[#F2F5F7]"
              : "bg-[#D85C32]/10 border-[#D85C32]/40 text-[#F2F5F7]"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-[#D6A84F]" />
          ) : (
            <AlertCircle className="w-4 h-4 text-[#D85C32]" />
          )}
          <span className="text-xs font-mono tracking-wider">{toast.message}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#0B1220] border-r border-[#F2F5F7]/10 flex flex-col justify-between shrink-0">
        <div className="flex flex-col h-[calc(100vh-70px)]">
          {/* Brand Header */}
          <div className="p-5 border-b border-[#F2F5F7]/10 shrink-0">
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
              <span className="text-[10px] font-mono text-[#D6A84F] tracking-widest uppercase font-semibold">
                NAVGAL ADMIN // FLIGHT OPERATIONS
              </span>
            </div>
          </div>

          {/* Grouped Navigation */}
          <nav className="flex-1 p-3 overflow-y-auto custom-scrollbar space-y-4">
            {NAV_GROUPS.map((group) => (
              <div key={group.group}>
                <div className="px-3 py-1 text-[10px] font-mono font-semibold tracking-widest text-[#B8C1CC]/60 uppercase">
                  {group.group}
                </div>
                <div className="mt-1 space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded text-xs font-mono tracking-wider transition-all text-left cursor-pointer ${
                          isActive
                            ? "bg-[#111A26] text-[#D6A84F] border border-[#D6A84F]/40 font-semibold"
                            : "text-[#9AA6B2] hover:text-[#F2F5F7] hover:bg-[#111A26]/60 border border-transparent"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* User Session & Logout */}
        <div className="p-4 border-t border-[#F2F5F7]/10 bg-[#05070B] flex items-center justify-between shrink-0 h-[70px]">
          <div className="truncate pr-2">
            <p className="text-xs font-mono font-semibold text-[#F2F5F7] truncate uppercase tracking-wider">
              {adminUser?.full_name || "ADMINISTRATOR"}
            </p>
            <p className="text-[10px] font-mono text-[#9AA6B2]/60 truncate">
              {adminUser?.email || "admin@navgal"}
            </p>
          </div>
          <button
            onClick={handleLogout}
            title="Log Out"
            className="p-2 text-[#9AA6B2] hover:text-[#D85C32] hover:bg-[#D85C32]/10 rounded transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#05070B]">
        {/* Top Header Bar */}
        <header className="h-16 border-b border-[#F2F5F7]/10 bg-[#0B1220]/80 backdrop-blur-md px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-heading font-bold text-[#F2F5F7] uppercase tracking-widest">
              {activeTab.replace("-", " ")}
            </h1>
            <span className="text-xs font-mono text-[#9AA6B2]">
              // CMS MANAGEMENT
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-xs font-mono text-[#9AA6B2] hover:text-[#D6A84F] border border-[#F2F5F7]/10 hover:border-[#D6A84F]/40 px-3 py-1.5 rounded bg-[#111A26] transition-all tracking-wider uppercase"
            >
              <span>View Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {/* ================================================================= */}
          {/* 1. OVERVIEW DASHBOARD */}
          {/* ================================================================= */}
          {activeTab === "overview" && (
            <div className="space-y-8 max-w-6xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                <div className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#9AA6B2] uppercase">NAV Fleet</span>
                    <Rocket className="w-4 h-4 text-[#D6A84F]" />
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#F2F5F7]">{navPrograms.length}</div>
                  <span className="text-[10px] font-mono text-[#B8C1CC]">ACTIVE VEHICLES</span>
                </div>

                <div className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#9AA6B2] uppercase">R&D Areas</span>
                    <Flame className="w-4 h-4 text-[#D85C32]" />
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#F2F5F7]">{research.length}</div>
                  <span className="text-[10px] font-mono text-[#B8C1CC]">RESEARCH STREAMS</span>
                </div>

                <div className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#9AA6B2] uppercase">Team Members</span>
                    <Users className="w-4 h-4 text-[#D6A84F]" />
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#F2F5F7]">{team.length}</div>
                  <span className="text-[10px] font-mono text-[#B8C1CC]">PERSONNEL</span>
                </div>

                <div className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#9AA6B2] uppercase">Inquiries</span>
                    <Mail className="w-4 h-4 text-[#B8C1CC]" />
                  </div>
                  <div className="text-2xl font-mono font-bold text-[#F2F5F7]">{inquiries.length}</div>
                  <span className="text-[10px] font-mono text-[#B8C1CC]">TRANSMISSIONS</span>
                </div>
              </div>

              {/* Status Overview Card */}
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-4">
                <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                  Operational Fleet Telemetry
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {navPrograms.map((vehicle) => (
                    <div key={vehicle.slug} className="p-4 rounded bg-[#111A26] border border-[#F2F5F7]/10 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-bold text-[#F2F5F7]">{vehicle.name}</span>
                        <span className="text-[10px] font-mono text-[#D6A84F]">{vehicle.status}</span>
                      </div>
                      <p className="text-xs text-[#9AA6B2] line-clamp-2">{vehicle.mission_objective}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 2. HERO SECTION CMS */}
          {/* ================================================================= */}
          {activeTab === "hero" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                      Hero Section Content
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Top landing banner headline, telemetry badge, and CTA paths.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("hero", hero)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 tracking-wider uppercase"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Eyebrow Technical Tag</label>
                    <input
                      type="text"
                      value={hero.eyebrow}
                      onChange={(e) => setHero({ ...hero, eyebrow: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Main Headline Title</label>
                    <input
                      type="text"
                      value={hero.title}
                      onChange={(e) => setHero({ ...hero, title: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Description Paragraph</label>
                    <textarea
                      rows={3}
                      value={hero.description}
                      onChange={(e) => setHero({ ...hero, description: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Primary CTA Text</label>
                      <input
                        type="text"
                        value={hero.primary_cta_text}
                        onChange={(e) => setHero({ ...hero, primary_cta_text: e.target.value })}
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Primary CTA Target URL</label>
                      <input
                        type="text"
                        value={hero.primary_cta_url}
                        onChange={(e) => setHero({ ...hero, primary_cta_url: e.target.value })}
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Telemetry Badge</label>
                      <input
                        type="text"
                        value={hero.telemetry_badge}
                        onChange={(e) => setHero({ ...hero, telemetry_badge: e.target.value })}
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Telemetry Status</label>
                      <input
                        type="text"
                        value={hero.telemetry_status}
                        onChange={(e) => setHero({ ...hero, telemetry_status: e.target.value })}
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                      />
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
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                      Mission & Vision Statements
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Core aerospace purpose and guiding principles.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("missions", mission)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 tracking-wider uppercase"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Official Mission Statement</label>
                  <textarea
                    rows={4}
                    value={mission.mission_text}
                    onChange={(e) => setMission({ ...mission, mission_text: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Official Vision Statement</label>
                  <textarea
                    rows={4}
                    value={mission.vision_text}
                    onChange={(e) => setMission({ ...mission, vision_text: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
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
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">About Navgal</h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Company overview, philosophy, and strategic direction.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("about", about)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 tracking-wider uppercase"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Section Title</label>
                  <input
                    type="text"
                    value={about.title}
                    onChange={(e) => setAbout({ ...about, title: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Description</label>
                  <textarea
                    rows={3}
                    value={about.description}
                    onChange={(e) => setAbout({ ...about, description: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Philosophy</label>
                  <textarea
                    rows={3}
                    value={about.philosophy}
                    onChange={(e) => setAbout({ ...about, philosophy: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Why Navgal</label>
                  <textarea
                    rows={3}
                    value={about.why_navgal}
                    onChange={(e) => setAbout({ ...about, why_navgal: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 5. NAV PROGRAM CMS */}
          {/* ================================================================= */}
          {activeTab === "nav-programs" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    NAV Rocket Vehicles
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Vehicle specifications, milestones, and telemetry status.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {navPrograms.map((vehicle) => (
                  <div
                    key={vehicle.slug}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-sm font-bold text-[#F2F5F7]">{vehicle.name}</span>
                        <span className="text-[10px] font-mono text-[#D6A84F] px-2 py-0.5 rounded bg-[#111A26] border border-[#F2F5F7]/10">
                          {vehicle.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#D7E0E8] font-mono mb-2">{vehicle.vehicle_type}</p>
                      <p className="text-xs text-[#9AA6B2] line-clamp-3 leading-relaxed mb-4">{vehicle.description}</p>
                      <div className="pt-2 border-t border-[#F2F5F7]/5 space-y-1 text-[11px] font-mono">
                        <div className="flex justify-between text-[#9AA6B2]">
                          <span>Propulsion Progress:</span>
                          <span className="text-[#D6A84F]">{vehicle.progress_propulsion}%</span>
                        </div>
                        <div className="flex justify-between text-[#9AA6B2]">
                          <span>Next Milestone:</span>
                          <span className="text-[#F2F5F7] truncate max-w-[150px]">{vehicle.next_milestone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#F2F5F7]/10 flex gap-2">
                      <button
                        onClick={() => setEditingItem({ section: "nav-programs", data: { ...vehicle } })}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded bg-[#111A26] hover:bg-[#111A26]/80 text-[#D6A84F] font-mono text-xs cursor-pointer border border-[#F2F5F7]/10 uppercase"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit Vehicle</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 6. R&D (RESEARCH & DEVELOPMENT) CMS */}
          {/* ================================================================= */}
          {activeTab === "research" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Research & Development
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Targeted R&D programs, combustion physics, and aerodynamic modeling.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      section: "research",
                      data: {
                        research_area: "",
                        description: "",
                        technical_category: "Propulsion",
                        status_tag: "RESEARCH",
                        status: "PUBLISHED",
                        display_order: research.length + 1,
                      },
                    })
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add R&D Program</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {research.map((item, idx) => (
                  <div
                    key={item.id || `research-${idx}`}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-[10px] font-mono text-[#D6A84F] uppercase">{item.technical_category}</span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#111A26] border border-[#F2F5F7]/10 text-[#D85C32]">
                          {item.status_tag}
                        </span>
                      </div>
                      <h4 className="font-heading font-semibold text-sm text-[#F2F5F7] mb-2">{item.research_area}</h4>
                      <p className="text-xs text-[#9AA6B2] leading-relaxed line-clamp-3">{item.description}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#F2F5F7]/10 flex items-center justify-between">
                      <button
                        onClick={() => setEditingItem({ section: "research", data: { ...item } })}
                        className="text-xs font-mono text-[#D6A84F] hover:underline cursor-pointer uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem("research", item.id)}
                        className="text-xs font-mono text-[#D85C32] hover:underline cursor-pointer uppercase"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 7. ORBITAL SUSTAINABILITY CMS */}
          {/* ================================================================= */}
          {activeTab === "orbital" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                      Orbital Sustainability Content
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Space debris mitigation roadmap, rendezvous dynamics, and long-term vision.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("orbital", orbital)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 tracking-wider uppercase"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Section Title</label>
                  <input
                    type="text"
                    value={orbital.title}
                    onChange={(e) => setOrbital({ ...orbital, title: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Detailed Description</label>
                  <textarea
                    rows={4}
                    value={orbital.description}
                    onChange={(e) => setOrbital({ ...orbital, description: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Long-Term Vision Summary</label>
                  <textarea
                    rows={3}
                    value={orbital.long_term_vision}
                    onChange={(e) => setOrbital({ ...orbital, long_term_vision: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 8. MISSION CONTROL CMS */}
          {/* ================================================================= */}
          {activeTab === "mission-control" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                      Mission Control Telemetry
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Live flight parameters, target launch dates, and subsystem states.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("mission-control", missionControl)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 tracking-wider uppercase"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Current Mission Title</label>
                    <input
                      type="text"
                      value={missionControl.current_mission}
                      onChange={(e) => setMissionControl({ ...missionControl, current_mission: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Target Launch Date (ISO)</label>
                    <input
                      type="text"
                      value={missionControl.target_launch_date}
                      onChange={(e) => setMissionControl({ ...missionControl, target_launch_date: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Current Objective</label>
                  <textarea
                    rows={2}
                    value={missionControl.current_objective}
                    onChange={(e) => setMissionControl({ ...missionControl, current_objective: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                  <div>
                    <label className="block text-[10px] font-mono text-[#9AA6B2] mb-1 uppercase">Propulsion Status</label>
                    <input
                      type="text"
                      value={missionControl.propulsion_status}
                      onChange={(e) => setMissionControl({ ...missionControl, propulsion_status: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3 py-1.5 text-xs text-[#F2F5F7] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-[#9AA6B2] mb-1 uppercase">Avionics Status</label>
                    <input
                      type="text"
                      value={missionControl.avionics_status}
                      onChange={(e) => setMissionControl({ ...missionControl, avionics_status: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3 py-1.5 text-xs text-[#F2F5F7] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-[#9AA6B2] mb-1 uppercase">Telemetry Status</label>
                    <input
                      type="text"
                      value={missionControl.telemetry_status}
                      onChange={(e) => setMissionControl({ ...missionControl, telemetry_status: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3 py-1.5 text-xs text-[#F2F5F7] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-[#9AA6B2] mb-1 uppercase">Recovery Status</label>
                    <input
                      type="text"
                      value={missionControl.recovery_status}
                      onChange={(e) => setMissionControl({ ...missionControl, recovery_status: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3 py-1.5 text-xs text-[#F2F5F7] font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 9. EDUCATION CMS */}
          {/* ================================================================= */}
          {activeTab === "education" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Education & Outreach
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Rockery workshops, DIY kits, and institutional programs.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      section: "education",
                      data: {
                        name: "",
                        description: "",
                        cta_text: "Learn More",
                        link_url: "#contact",
                        status: "PUBLISHED",
                        display_order: education.length + 1,
                      },
                    })
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Program</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {education.map((item, idx) => (
                  <div
                    key={item.id || `edu-${idx}`}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#D6A84F] uppercase">{item.status}</span>
                      <h4 className="font-heading font-semibold text-sm text-[#F2F5F7] mt-1 mb-2">{item.name}</h4>
                      <p className="text-xs text-[#9AA6B2] leading-relaxed line-clamp-3">{item.description}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#F2F5F7]/10 flex items-center justify-between">
                      <button
                        onClick={() => setEditingItem({ section: "education", data: { ...item } })}
                        className="text-xs font-mono text-[#D6A84F] hover:underline cursor-pointer uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem("education", item.id)}
                        className="text-xs font-mono text-[#D85C32] hover:underline cursor-pointer uppercase"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 10. PROJECTS CMS */}
          {/* ================================================================= */}
          {activeTab === "projects" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Projects & Milestones
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Engineering programs, testbed vehicles, and simulation pipelines.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      section: "projects",
                      data: {
                        name: "",
                        slug: `project-${Date.now()}`,
                        short_description: "",
                        full_description: "",
                        technology: "",
                        status_badge: "IN DEVELOPMENT",
                        status: "PUBLISHED",
                        images: [],
                        videos: [],
                        links: [],
                        date: new Date().getFullYear().toString(),
                        is_featured: true,
                        display_order: projects.length + 1,
                      },
                    })
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {projects.map((proj) => (
                  <div
                    key={proj.id || proj.slug}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-[10px] font-mono text-[#D6A84F] uppercase">{proj.status_badge}</span>
                        <span className="text-[10px] font-mono text-[#9AA6B2]">{proj.date}</span>
                      </div>
                      <h4 className="font-heading font-semibold text-sm text-[#F2F5F7] mb-2">{proj.name}</h4>
                      <p className="text-xs text-[#9AA6B2] leading-relaxed mb-3">{proj.short_description}</p>
                      <p className="text-[11px] font-mono text-[#B8C1CC]">{proj.technology}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#F2F5F7]/10 flex items-center justify-between">
                      <button
                        onClick={() => setEditingItem({ section: "projects", data: { ...proj } })}
                        className="text-xs font-mono text-[#D6A84F] hover:underline cursor-pointer uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem("projects", proj.id, proj.slug)}
                        className="text-xs font-mono text-[#D85C32] hover:underline cursor-pointer uppercase"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 11. TEAM MEMBERS CMS */}
          {/* ================================================================= */}
          {activeTab === "team" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Team Members
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Leadership, propulsion engineers, and mission specialists.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      section: "team",
                      data: {
                        name: "",
                        role: "Aerospace Engineer",
                        department: "Engineering",
                        photo_url: "",
                        display_order: team.length + 1,
                        status: "PUBLISHED",
                      },
                    })
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Member</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                {team.map((member) => (
                  <div
                    key={member.id || member.name}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-16 h-16 rounded bg-[#111A26] border border-[#F2F5F7]/10 overflow-hidden mb-3 relative flex items-center justify-center">
                        {member.photo_url ? (
                          <Image src={member.photo_url} alt={member.name} fill className="object-cover" />
                        ) : (
                          <Users className="w-6 h-6 text-[#9AA6B2]/40" />
                        )}
                      </div>
                      <h4 className="font-heading font-semibold text-sm text-[#F2F5F7]">{member.name}</h4>
                      <p className="text-xs font-mono text-[#D6A84F] mt-0.5">{member.role}</p>
                      <span className="text-[10px] font-mono text-[#9AA6B2]/70 uppercase block mt-1">
                        {member.department}
                      </span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F2F5F7]/10 flex items-center justify-between">
                      <button
                        onClick={() => setEditingItem({ section: "team", data: { ...member } })}
                        className="text-xs font-mono text-[#D6A84F] hover:underline cursor-pointer uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem("team", member.id)}
                        className="text-xs font-mono text-[#D85C32] hover:underline cursor-pointer uppercase"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 12. NEWS POSTS CMS */}
          {/* ================================================================= */}
          {activeTab === "news" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    News & Updates
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Official announcements, milestone logs, and test firing updates.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      section: "news",
                      data: {
                        title: "",
                        slug: `update-${Date.now()}`,
                        excerpt: "",
                        content: "",
                        category: "Milestone",
                        author: "Navgal Media",
                        published_date: new Date().toISOString().split("T")[0],
                        is_featured: true,
                        status: "PUBLISHED",
                      },
                    })
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Publish Article</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {news.map((item) => (
                  <div
                    key={item.id || item.slug}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#111A26] border border-[#F2F5F7]/10 text-[#D6A84F]">
                          {item.category}
                        </span>
                        <span className="text-[10px] font-mono text-[#9AA6B2]">{item.published_date}</span>
                      </div>
                      <h4 className="font-heading font-semibold text-sm text-[#F2F5F7] mb-2 leading-snug">{item.title}</h4>
                      <p className="text-xs text-[#9AA6B2] leading-relaxed line-clamp-3">{item.excerpt}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F2F5F7]/10 flex items-center justify-between">
                      <button
                        onClick={() => setEditingItem({ section: "news", data: { ...item } })}
                        className="text-xs font-mono text-[#D6A84F] hover:underline cursor-pointer uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem("news", item.id, item.slug)}
                        className="text-xs font-mono text-[#D85C32] hover:underline cursor-pointer uppercase"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 13. GALLERY CMS */}
          {/* ================================================================= */}
          {activeTab === "gallery" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Media Gallery
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Official videos, propulsion footage, and rocket photography.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      section: "gallery",
                      data: {
                        title: "",
                        type: "video",
                        category: "Testing",
                        src: "",
                        description: "",
                        display_order: gallery.length + 1,
                        status: "PUBLISHED",
                      },
                    })
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Media Item</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {gallery.map((item, idx) => (
                  <div
                    key={item.id || `gal-${idx}`}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono text-[#D6A84F] uppercase">{item.category}</span>
                        <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#111A26] text-[#B8C1CC] uppercase">
                          {item.type}
                        </span>
                      </div>
                      <h4 className="font-heading font-semibold text-sm text-[#F2F5F7] mb-1">{item.title}</h4>
                      <p className="text-xs text-[#9AA6B2] line-clamp-2">{item.description}</p>
                      <p className="text-[10px] font-mono text-[#9AA6B2]/50 truncate mt-2">{item.src}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F2F5F7]/10 flex items-center justify-between">
                      <button
                        onClick={() => setEditingItem({ section: "gallery", data: { ...item } })}
                        className="text-xs font-mono text-[#D6A84F] hover:underline cursor-pointer uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem("gallery", item.id)}
                        className="text-xs font-mono text-[#D85C32] hover:underline cursor-pointer uppercase"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 14. PARTNERS CMS */}
          {/* ================================================================= */}
          {activeTab === "partners" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Strategic Partners
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Academic institutions, consortiums, and aerospace affiliates.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      section: "partners",
                      data: {
                        name: "",
                        type: "Academic",
                        description: "",
                        display_order: partners.length + 1,
                        status: "PUBLISHED",
                      },
                    })
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Partner</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {partners.map((partner, idx) => (
                  <div
                    key={partner.id || `partner-${idx}`}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#D6A84F] uppercase">{partner.type}</span>
                      <h4 className="font-heading font-semibold text-sm text-[#F2F5F7] mt-1 mb-2">{partner.name}</h4>
                      <p className="text-xs text-[#9AA6B2] leading-relaxed line-clamp-3">{partner.description}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#F2F5F7]/10 flex items-center justify-between">
                      <button
                        onClick={() => setEditingItem({ section: "partners", data: { ...partner } })}
                        className="text-xs font-mono text-[#D6A84F] hover:underline cursor-pointer uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem("partners", partner.id)}
                        className="text-xs font-mono text-[#D85C32] hover:underline cursor-pointer uppercase"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 15. CAREERS CMS */}
          {/* ================================================================= */}
          {activeTab === "careers" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Careers & Job Openings
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Engineering, software, and mission operations positions.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      section: "careers",
                      data: {
                        title: "",
                        slug: `career-${Date.now()}`,
                        department: "Engineering",
                        location: "Tamil Nadu, India",
                        type: "Full-Time",
                        experience: "2+ Years",
                        description: "",
                        requirements: [],
                        responsibilities: [],
                        display_order: careers.length + 1,
                        status: "PUBLISHED",
                      },
                    })
                  }
                  className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Opening</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {careers.map((job) => (
                  <div
                    key={job.id || job.title}
                    className="p-5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono text-[#D6A84F] uppercase">{job.department}</span>
                        <span className="text-[10px] font-mono text-[#9AA6B2]">{job.location}</span>
                      </div>
                      <h4 className="font-heading font-semibold text-sm text-[#F2F5F7] mb-2">{job.title}</h4>
                      <p className="text-xs text-[#9AA6B2] leading-relaxed line-clamp-3 mb-3">{job.description}</p>
                      <span className="text-[10px] font-mono text-[#B8C1CC]">{job.experience} // {job.type}</span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F2F5F7]/10 flex items-center justify-between">
                      <button
                        onClick={() => setEditingItem({ section: "careers", data: { ...job } })}
                        className="text-xs font-mono text-[#D6A84F] hover:underline cursor-pointer uppercase"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteItem("careers", job.id, job.slug)}
                        className="text-xs font-mono text-[#D85C32] hover:underline cursor-pointer uppercase"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 16. MEDIA LIBRARY */}
          {/* ================================================================= */}
          {activeTab === "media" && (
            <div className="space-y-6 max-w-6xl">
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-4">
                <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                  Upload Media Asset
                </h3>
                <p className="text-xs text-[#9AA6B2] font-mono">
                  Upload official rocket imagery, high-speed test videos, or 3D vehicle assets to Supabase Storage.
                </p>
                <label className="inline-flex items-center gap-2 px-5 py-3 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer tracking-wider uppercase">
                  <Upload className="w-4 h-4" />
                  <span>Choose File to Upload</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) await handleFileUpload(file, "media-library");
                    }}
                  />
                </label>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 17. CONTACT INQUIRIES */}
          {/* ================================================================= */}
          {activeTab === "inquiries" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Contact Submissions
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Incoming transmissions and partnership inquiries.
                  </p>
                </div>
              </div>

              {inquiries.length === 0 ? (
                <div className="p-12 rounded bg-[#0B1220] border border-[#F2F5F7]/10 text-center">
                  <p className="text-xs font-mono text-[#9AA6B2]">NO CONTACT SUBMISSIONS TRANSMITTED YET</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="p-4 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-bold text-[#F2F5F7]">{inq.name} ({inq.email})</span>
                        <span className="text-[10px] font-mono text-[#D6A84F] px-2 py-0.5 rounded bg-[#111A26]">
                          {inq.category || "GENERAL"}
                        </span>
                      </div>
                      <p className="text-xs text-[#D7E0E8]">{inq.message}</p>
                      <span className="text-[9px] font-mono text-[#9AA6B2]/50 block">{inq.created_at}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* 18. GLOBAL SETTINGS CMS */}
          {/* ================================================================= */}
          {activeTab === "settings" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-4">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                      Global Site Settings
                    </h3>
                    <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                      Company metadata, headquarters contact, and official social connectivity.
                    </p>
                  </div>
                  <button
                    onClick={() => handleSaveSection("settings", settings)}
                    disabled={saving}
                    className="flex items-center gap-2 px-4 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 tracking-wider uppercase"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{saving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Company Name</label>
                    <input
                      type="text"
                      value={settings.company_name}
                      onChange={(e) => setSettings({ ...settings, company_name: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Contact Email</label>
                    <input
                      type="email"
                      value={settings.contact_email}
                      onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Tagline</label>
                  <input
                    type="text"
                    value={settings.tagline}
                    onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Headquarters Address</label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">LinkedIn URL</label>
                    <input
                      type="text"
                      value={settings.social_links.linkedin}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          social_links: { ...settings.social_links, linkedin: e.target.value },
                        })
                      }
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Instagram URL</label>
                    <input
                      type="text"
                      value={settings.social_links.instagram}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          social_links: { ...settings.social_links, instagram: e.target.value },
                        })
                      }
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 19. SECURITY */}
          {/* ================================================================= */}
          {activeTab === "security" && (
            <div className="space-y-6 max-w-4xl">
              <div className="p-6 rounded bg-[#0B1220] border border-[#F2F5F7]/10 space-y-5">
                <div className="border-b border-[#F2F5F7]/10 pb-4">
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    Administrator Security & Password
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Update master flight director credentials securely.
                  </p>
                </div>

                <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">New Password</label>
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3.5 py-2 text-sm text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 px-5 py-2.5 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 tracking-wider uppercase"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{saving ? "Updating..." : "Update Master Password"}</span>
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* 20. AUDIT LOGS */}
          {/* ================================================================= */}
          {activeTab === "audit" && (
            <div className="space-y-6 max-w-6xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                    System Audit Logs
                  </h3>
                  <p className="text-xs text-[#9AA6B2] font-mono mt-0.5">
                    Immutable activity records for all administrative actions.
                  </p>
                </div>
              </div>

              {auditLogs.length === 0 ? (
                <div className="p-12 rounded bg-[#0B1220] border border-[#F2F5F7]/10 text-center">
                  <p className="text-xs font-mono text-[#9AA6B2]">NO AUDIT LOG RECORDS RECORDED</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {auditLogs.map((log) => (
                    <div key={log.id} className="p-3.5 rounded bg-[#0B1220] border border-[#F2F5F7]/10 flex items-center justify-between text-xs font-mono">
                      <div>
                        <span className="text-[#D6A84F] font-semibold uppercase">[{log.action}]</span>{" "}
                        <span className="text-[#F2F5F7] uppercase">{log.content_type}</span>{" "}
                        <span className="text-[#9AA6B2]">by {log.user_email}</span>
                      </div>
                      <span className="text-[#9AA6B2]/50 text-[10px]">{log.created_at}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* ===================================================================== */}
      {/* EDIT / CREATE MODAL */}
      {/* ===================================================================== */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-[#05070B]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#0B1220] border border-[#F2F5F7]/20 rounded p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between border-b border-[#F2F5F7]/10 pb-3">
              <h3 className="font-heading text-sm font-bold text-[#F2F5F7] uppercase tracking-wider">
                Edit {editingItem.section.toUpperCase()}
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="text-[#9AA6B2] hover:text-[#F2F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {Object.keys(editingItem.data).map((key) => {
                if (key === "id" || key === "updated_at") return null;
                const value = editingItem.data[key];

                if (key === "description" || key === "full_description" || key === "content") {
                  return (
                    <div key={key}>
                      <label className="block text-xs font-mono text-[#9AA6B2] mb-1 uppercase tracking-wider">{key}</label>
                      <textarea
                        rows={4}
                        value={value || ""}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, [key]: e.target.value },
                          })
                        }
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3 py-2 text-xs text-[#F2F5F7] focus:border-[#D6A84F] outline-none"
                      />
                    </div>
                  );
                }

                if (typeof value === "number") {
                  return (
                    <div key={key}>
                      <label className="block text-xs font-mono text-[#9AA6B2] mb-1 uppercase tracking-wider">{key}</label>
                      <input
                        type="number"
                        value={value}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, [key]: parseFloat(e.target.value) || 0 },
                          })
                        }
                        className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3 py-2 text-xs text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                      />
                    </div>
                  );
                }

                if (Array.isArray(value)) {
                  return null; // Skip complex array rendering in simple modal
                }

                return (
                  <div key={key}>
                    <label className="block text-xs font-mono text-[#9AA6B2] mb-1 uppercase tracking-wider">{key}</label>
                    <input
                      type="text"
                      value={value || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, [key]: e.target.value },
                        })
                      }
                      className="w-full bg-[#111A26] border border-[#F2F5F7]/10 rounded px-3 py-2 text-xs text-[#F2F5F7] focus:border-[#D6A84F] outline-none font-mono"
                    />
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#F2F5F7]/10">
              <button
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 rounded bg-[#111A26] text-[#9AA6B2] hover:text-[#F2F5F7] font-mono text-xs cursor-pointer tracking-wider uppercase"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSaveCollectionItem(editingItem.section, editingItem.data)}
                disabled={saving}
                className="px-5 py-2 rounded bg-[#D6A84F] hover:bg-[#D6A84F]/90 text-[#05070B] font-mono text-xs font-semibold cursor-pointer disabled:opacity-50 tracking-wider uppercase"
              >
                {saving ? "Saving..." : "Save Record"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
