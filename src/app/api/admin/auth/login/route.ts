import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { logAdminAudit } from "@/lib/cms/audit";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      // In local dev without Supabase configured, support development fallback
      if (email === "admin@navgalaerospace.com" && password === "navgal@space2026") {
        return NextResponse.json({
          success: true,
          user: { email, role: "admin", id: "dev-admin-id" },
          isDevMock: true,
        });
      }
      return NextResponse.json(
        { error: "Supabase authentication is not configured in this environment" },
        { status: 500 }
      );
    }

    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: authError?.message || "Invalid credentials" },
        { status: 401 }
      );
    }

    // Role check: verify that user is an admin
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role, full_name")
      .eq("id", authData.user.id)
      .single();

    if (profileError || !profile || profile.role !== "admin") {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: "Unauthorized. Admin role is required to access the console." },
        { status: 403 }
      );
    }

    await logAdminAudit({
      userId: authData.user.id,
      userEmail: authData.user.email || email,
      action: "LOGIN",
      contentType: "auth",
      changes: { full_name: profile.full_name, role: profile.role },
    });

    return NextResponse.json({
      success: true,
      user: {
        id: authData.user.id,
        email: authData.user.email,
        role: profile.role,
        full_name: profile.full_name,
      },
    });
  } catch (err: unknown) {
    console.error("Login API error:", err);
    return NextResponse.json(
      { error: "An unexpected authentication error occurred." },
      { status: 500 }
    );
  }
}
