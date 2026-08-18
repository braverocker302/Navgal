"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Lock, Mail, ShieldAlert, ArrowRight, Loader2, KeyRound } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Authentication failed.");
      }

      // Store in localStorage for fast client-side session awareness
      localStorage.setItem("navgal_admin_user", JSON.stringify(data.user));
      router.push("/admin-console-x7k9");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred during login.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#05070B] relative overflow-hidden px-4">
      {/* Background atmospheric radial glow */}
      <div className="absolute w-[600px] h-[600px] bg-[#D6A84F]/5 rounded-full blur-[140px] pointer-events-none -top-40 -left-40" />
      <div className="absolute w-[500px] h-[500px] bg-[#D85C32]/5 rounded-full blur-[140px] pointer-events-none -bottom-40 -right-40" />

      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#F2F5F7 1px, transparent 1px), linear-gradient(90deg, #F2F5F7 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="w-full max-w-md z-10">
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="inline-block relative w-48 h-12 mb-4">
            <Image
              src="/assets/branding/Primary Logo.png"
              alt="Navgal Aerospace"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1220] border border-[#F2F5F7]/10 text-[11px] font-mono text-[#D6A84F] tracking-widest uppercase">
            <KeyRound className="w-3.5 h-3.5" />
            <span>Mission Admin Console</span>
          </div>
          <p className="text-xs text-[#9AA6B2] mt-2 font-mono">
            SECURE ACCESS // FLIGHT & CONTENT OPERATIONS
          </p>
        </div>

        {/* Login card */}
        <div className="bg-[#0B1220]/90 backdrop-blur-xl border border-[#F2F5F7]/10 rounded-2xl p-8 shadow-2xl shadow-black/80">
          <h2 className="text-xl font-heading font-semibold text-[#F2F5F7] mb-1">
            Sign In
          </h2>
          <p className="text-xs text-[#9AA6B2] mb-6">
            Enter your authorized administrative credentials to proceed.
          </p>

          {error && (
            <div className="mb-6 p-3.5 rounded-lg bg-[#D85C32]/10 border border-[#D85C32]/30 flex items-start gap-3 text-xs text-[#F2F5F7]">
              <ShieldAlert className="w-4 h-4 text-[#D85C32] shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-[#9AA6B2] mb-1.5 uppercase tracking-wider">
                Administrator Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-[#9AA6B2]/60" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@navgalaerospace.com"
                  className="w-full bg-[#111A26] border border-[#F2F5F7]/10 focus:border-[#D6A84F] focus:ring-1 focus:ring-[#D6A84F] rounded-lg pl-10 pr-4 py-2.5 text-sm text-[#F2F5F7] placeholder-[#9AA6B2]/40 outline-none transition-all font-sans"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-mono text-[#9AA6B2] uppercase tracking-wider">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-[#9AA6B2]/60" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#111A26] border border-[#F2F5F7]/10 focus:border-[#D6A84F] focus:ring-1 focus:ring-[#D6A84F] rounded-lg pl-10 pr-4 py-2.5 text-sm text-[#F2F5F7] placeholder-[#9AA6B2]/40 outline-none transition-all font-sans"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-gradient-to-r from-[#D6A84F] to-[#D85C32] hover:brightness-110 text-[#05070B] font-semibold text-sm py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 cursor-pointer shadow-lg shadow-[#D6A84F]/10 font-mono tracking-wider uppercase"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Authenticate & Enter</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#F2F5F7]/5 text-center">
            <p className="text-[10px] font-mono text-[#9AA6B2]/50 tracking-wider">
              PROTECTED BY SUPABASE AUTHENTICATION & ROW LEVEL SECURITY
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-[11px] font-mono text-[#9AA6B2]/40">
            NAVGAL AEROSPACE SYSTEMS // ORBITAL INFRASTRUCTURE
          </p>
        </div>
      </div>
    </div>
  );
}
