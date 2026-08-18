import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { logAdminAudit } from "@/lib/cms/audit";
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

const ALLOWED_TABLES: Record<string, string> = {
  settings: "site_settings",
  hero: "hero",
  missions: "missions",
  about: "about",
  "nav-programs": "nav_programs",
  technologies: "technologies",
  research: "research",
  orbital: "orbital_sustainability",
  "mission-control": "mission_control",
  education: "education_programs",
  projects: "projects",
  team: "team_members",
  news: "news_posts",
  gallery: "gallery_items",
  partners: "partners",
  careers: "careers",
  inquiries: "contact_submissions",
  audit: "admin_audit_logs",
};

function normalizeSectionData(tableName: string, data: any) {
  switch (tableName) {
    case "site_settings":
      return normalizeSiteSettings(data);
    case "hero":
      return normalizeHero(data);
    case "missions":
      return normalizeMissions(data);
    case "about":
      return normalizeAbout(data);
    case "nav_programs":
      return normalizeNavPrograms(data);
    case "team_members":
      return normalizeTeamMembers(data);
    case "news_posts":
      return normalizeNewsPosts(data);
    case "gallery_items":
      return normalizeGalleryItems(data);
    case "careers":
      return normalizeCareers(data);
    default:
      return data;
  }
}

// Helper to verify admin authorization
async function verifyAdminAuth() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    // In local dev without Supabase credentials, allow fallback
    return {
      authorized: true,
      user: { id: "dev-admin-id", email: "dev-admin@navgalaerospace.com" },
      isDevMock: true,
    };
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { authorized: false, status: 401, error: "Unauthorized" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    return { authorized: false, status: 403, error: "Forbidden: Admin role required" };
  }

  return { authorized: true, user };
}

// GET: fetch data for admin (includes draft/archived items)
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ section: string }> }
) {
  const { section } = await params;
  const auth = await verifyAdminAuth();
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const tableName = ALLOWED_TABLES[section];
  if (!tableName) {
    return NextResponse.json({ error: "Invalid section" }, { status: 404 });
  }

  const adminClient = createAdminSupabaseClient();
  if (!adminClient) {
    // Return normalized dev initial seed using correct tableName
    const rawSeed = (INITIAL_CMS_SEED as unknown as Record<string, unknown>)[tableName];
    const normalizedSeed = normalizeSectionData(tableName, rawSeed);
    return NextResponse.json({
      data: normalizedSeed || (tableName.endsWith("s") ? [] : {}),
      isDevMock: true,
    });
  }

  let query = adminClient.from(tableName).select("*");
  if (["technologies", "research", "projects", "team_members", "gallery_items", "partners", "careers", "education_programs", "nav_programs"].includes(tableName)) {
    query = query.order("display_order", { ascending: true });
  } else if (tableName === "news_posts") {
    query = query.order("published_date", { ascending: false });
  } else if (tableName === "admin_audit_logs" || tableName === "contact_submissions") {
    query = query.order("created_at", { ascending: false });
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const normalizedData = normalizeSectionData(tableName, data);
  return NextResponse.json({ data: normalizedData });
}

// POST: Create or Update section item
export async function POST(
  request: Request,
  { params }: { params: Promise<{ section: string }> }
) {
  const { section } = await params;
  const auth = await verifyAdminAuth();
  if (!auth.authorized || !auth.user) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const tableName = ALLOWED_TABLES[section];
  if (!tableName) {
    return NextResponse.json({ error: "Invalid section" }, { status: 404 });
  }

  const payload = await request.json();
  const adminClient = createAdminSupabaseClient();

  if (!adminClient) {
    const normalized = normalizeSectionData(tableName, payload);
    return NextResponse.json({
      success: true,
      data: normalized,
      isDevMock: true,
      message: "Changes saved in development mode.",
    });
  }

  // Handle singletons vs collection tables
  const isSingleton = ["site_settings", "hero", "missions", "about", "orbital_sustainability", "mission_control"].includes(tableName);

  let result;
  if (isSingleton) {
    const recordId = payload.id || (tableName === "site_settings" ? "global" : tableName === "hero" ? "hero_main" : tableName === "missions" ? "mission_vision" : tableName === "about" ? "about_main" : tableName === "orbital_sustainability" ? "orbital_main" : "mission_control_main");
    result = await adminClient
      .from(tableName)
      .upsert({ ...payload, id: recordId, updated_at: new Date().toISOString() })
      .select()
      .single();
  } else if (payload.id) {
    // Update existing collection item
    result = await adminClient
      .from(tableName)
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq("id", payload.id)
      .select()
      .single();
  } else {
    // Insert new collection item
    result = await adminClient
      .from(tableName)
      .insert({ ...payload, updated_at: new Date().toISOString() })
      .select()
      .single();
  }

  if (result.error) {
    return NextResponse.json({ error: result.error.message }, { status: 500 });
  }

  await logAdminAudit({
    userId: auth.user.id,
    userEmail: auth.user.email || "admin",
    action: payload.id ? "UPDATE" : "CREATE",
    contentType: section,
    contentId: payload.id || (isSingleton ? tableName : undefined),
    changes: payload,
  });

  const normalized = normalizeSectionData(tableName, result.data);
  return NextResponse.json({ success: true, data: normalized });
}

// DELETE: Remove a collection item
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ section: string }> }
) {
  const { section } = await params;
  const auth = await verifyAdminAuth();
  if (!auth.authorized || !auth.user) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const tableName = ALLOWED_TABLES[section];
  if (!tableName) {
    return NextResponse.json({ error: "Invalid section" }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Item ID is required for deletion" }, { status: 400 });
  }

  const adminClient = createAdminSupabaseClient();
  if (!adminClient) {
    return NextResponse.json({ success: true, message: `Item ${id} deleted (dev mode)` });
  }

  const { error } = await adminClient.from(tableName).delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminAudit({
    userId: auth.user.id,
    userEmail: auth.user.email || "admin",
    action: "DELETE",
    contentType: section,
    contentId: id,
  });

  return NextResponse.json({ success: true, message: "Item deleted successfully" });
}
