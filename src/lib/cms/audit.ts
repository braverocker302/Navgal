import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export interface LogAuditParams {
  userId?: string;
  userEmail: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'PUBLISH' | 'ARCHIVE' | 'LOGIN' | 'PASSWORD_CHANGE';
  contentType: string;
  contentId?: string;
  changes?: Record<string, unknown>;
}

export async function logAdminAudit(params: LogAuditParams) {
  try {
    const adminClient = createAdminSupabaseClient();
    if (!adminClient) {
      // In local dev without Supabase keys, log to console for development audit visibility
      console.log("[ADMIN AUDIT LOG]", {
        timestamp: new Date().toISOString(),
        ...params,
      });
      return;
    }

    await adminClient.from("admin_audit_logs").insert({
      user_id: params.userId || null,
      user_email: params.userEmail,
      action: params.action,
      content_type: params.contentType,
      content_id: params.contentId || null,
      changes: params.changes || null,
    });
  } catch (err) {
    console.error("Failed to write audit log:", err);
  }
}
