import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { logAdminAudit } from "@/lib/cms/audit";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// Allowed MIME types
const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
  "image/gif",
  "video/mp4",
  "video/webm",
  "model/gltf-binary",
  "model/gltf+json",
  "application/octet-stream", // Frequently sent for .glb
];

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    let user = { id: "dev-admin-id", email: "admin@navgalaerospace.com" };

    if (supabase) {
      const {
        data: { user: authUser },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !authUser) {
        return NextResponse.json({ error: "Unauthorized. Admin login required." }, { status: 401 });
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", authUser.id)
        .single();

      if (!profile || profile.role !== "admin") {
        return NextResponse.json({ error: "Forbidden: Admin role required." }, { status: 403 });
      }

      user = { id: authUser.id, email: authUser.email || "admin" };
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const category = (formData.get("category") as string) || "General";
    const altText = (formData.get("altText") as string) || "";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Determine type
    const fileName = file.name;
    const fileExtension = path.extname(fileName).toLowerCase();
    let fileType: "image" | "video" | "3d_model" | "document" = "image";

    if ([".mp4", ".webm", ".mov"].includes(fileExtension)) {
      fileType = "video";
    } else if ([".glb", ".gltf"].includes(fileExtension)) {
      fileType = "3d_model";
    } else if (![".jpg", ".jpeg", ".png", ".webp", ".svg", ".gif"].includes(fileExtension)) {
      fileType = "document";
    }

    // Size limit: 100MB for video/3D, 15MB for images
    const maxBytes = fileType === "image" ? 15 * 1024 * 1024 : 100 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json(
        { error: `File exceeds maximum allowed size (${fileType === "image" ? "15MB" : "100MB"}).` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const sanitizedName = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    const adminClient = createAdminSupabaseClient();
    let publicUrl = "";

    if (adminClient) {
      // Upload to Supabase Storage bucket 'media'
      const { data: storageData, error: storageError } = await adminClient.storage
        .from("media")
        .upload(sanitizedName, buffer, {
          contentType: file.type || "application/octet-stream",
          upsert: true,
        });

      if (storageError) {
        console.warn("Supabase Storage bucket upload error:", storageError.message);
      } else if (storageData) {
        const { data: urlData } = adminClient.storage.from("media").getPublicUrl(sanitizedName);
        publicUrl = urlData.publicUrl;
      }
    }

    // If storage is not configured or as dev fallback, save to public/uploads
    if (!publicUrl) {
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      await mkdir(uploadDir, { recursive: true });
      const filePath = path.join(uploadDir, sanitizedName);
      await writeFile(filePath, buffer);
      publicUrl = `/uploads/${sanitizedName}`;
    }

    // Record in media table
    if (adminClient) {
      await adminClient.from("media").insert({
        name: fileName,
        file_url: publicUrl,
        file_type: fileType,
        file_size: file.size,
        category,
        alt_text: altText,
        is_public: true,
      });
    }

    await logAdminAudit({
      userId: user.id,
      userEmail: user.email,
      action: "CREATE",
      contentType: "media",
      changes: { file_name: fileName, file_url: publicUrl, file_type: fileType, file_size: file.size },
    });

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileType,
      fileName,
      size: file.size,
    });
  } catch (err: unknown) {
    console.error("Media upload error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred during media upload." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const adminClient = createAdminSupabaseClient();
  if (!adminClient) {
    return NextResponse.json({ media: [] });
  }

  const { data, error } = await adminClient
    .from("media")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ media: data });
}
