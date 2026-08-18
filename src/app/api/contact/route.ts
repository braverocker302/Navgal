import { NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const { name, email, subject, category, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const adminClient = createAdminSupabaseClient();
    if (adminClient) {
      const { error } = await adminClient.from("contact_submissions").insert({
        name,
        email,
        subject: subject || "Website Inquiry",
        category: category || "General",
        message,
        status: "NEW",
      });

      if (error) {
        console.error("Supabase contact submission error:", error.message);
      }
    } else {
      console.log("[LOCAL CONTACT SUBMISSION RECEIVED]:", { name, email, subject, category, message });
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out to Navgal Aerospace. Our mission team will respond shortly.",
    });
  } catch (err: unknown) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "An error occurred while transmitting your message. Please try again." },
      { status: 500 }
    );
  }
}
