"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SiteSettings } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";

gsap.registerPlugin(ScrollTrigger);

const ENQUIRY_TYPES = [
  "Partnership",
  "Sponsorship",
  "Research Collaboration",
  "Education & Workshops",
  "Aerospace Consulting",
  "Media & Press",
  "General Enquiry",
];

interface ContactProps {
  settings?: SiteSettings;
}

export default function Contact({ settings = INITIAL_CMS_SEED.site_settings }: ContactProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    enquiryType: "General Enquiry",
    organization: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-content",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          category: formData.enquiryType,
          subject: formData.organization ? `Inquiry from ${formData.organization}` : "Website Contact",
          message: formData.message,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "Transmission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="contact-content max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-titanium" />
              <span className="text-label text-platinum uppercase">
                Communication
              </span>
              <div className="w-8 h-px bg-titanium" />
            </div>
            <h2 className="heading-section text-lunar-white">
              Get in <span className="text-ice-white font-semibold">Touch</span>
            </h2>
            <p className="text-sm text-moon-gray mt-3">
              Direct all official inquiries regarding propulsion programs, partnerships, and operations to{" "}
              <span className="text-[#D6A84F] font-mono">{settings.contact_email}</span>.
            </p>

            {/* Social Channels */}
            <div className="flex items-center justify-center gap-4 mt-6">
              {settings.social_links.linkedin && (
                <a
                  href={settings.social_links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-space-navy border border-lunar-white/15 text-platinum hover:text-ice-white hover:border-titanium transition-all text-xs font-medium"
                >
                  <svg className="w-3.5 h-3.5 text-[#D6A84F]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 0 0 1.64-1.64 1.64 1.64 0 1 0-3.28 0c0 .91.73 1.64 1.64 1.64m1.37 9.74v-8.37H5.09v8.37h2.74z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              )}

              {settings.social_links.instagram && (
                <a
                  href={settings.social_links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-space-navy border border-lunar-white/15 text-platinum hover:text-ice-white hover:border-titanium transition-all text-xs font-medium"
                >
                  <svg className="w-3.5 h-3.5 text-[#D85C32]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>

          {submitted ? (
            <div className="glass-card p-12 text-center border border-[#D6A84F]/30 animate-fade-in">
              <div className="w-14 h-14 rounded-full bg-[#D6A84F]/10 border border-[#D6A84F]/40 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-[#D6A84F]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-lg text-lunar-white mb-2">
                Transmission Received
              </h3>
              <p className="text-sm text-moon-gray max-w-md mx-auto">
                Thank you for contacting Navgal Aerospace. Your message has been routed to our mission team.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="p-3.5 rounded-lg bg-[#D85C32]/10 border border-[#D85C32]/30 text-xs text-[#F2F5F7]">
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-mono text-moon-gray text-xs mb-2 uppercase">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-space-navy/50 border border-lunar-white/10 rounded text-lunar-white text-sm focus:border-[#D6A84F] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-mono text-moon-gray text-xs mb-2 uppercase">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-space-navy/50 border border-lunar-white/10 rounded text-lunar-white text-sm focus:border-[#D6A84F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-mono text-moon-gray text-xs mb-2 uppercase">
                    Enquiry Type
                  </label>
                  <select
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full px-4 py-3 bg-space-navy border border-lunar-white/10 rounded text-lunar-white text-sm focus:border-[#D6A84F] focus:outline-none transition-colors"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-mono text-moon-gray text-xs mb-2 uppercase">
                    Organization (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-4 py-3 bg-space-navy/50 border border-lunar-white/10 rounded text-lunar-white text-sm focus:border-[#D6A84F] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-mono text-moon-gray text-xs mb-2 uppercase">
                  Message *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-space-navy/50 border border-lunar-white/10 rounded text-lunar-white text-sm focus:border-[#D6A84F] focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-[#D6A84F] hover:brightness-110 text-[#05070B] font-mono font-semibold text-xs uppercase tracking-widest rounded transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? "Transmitting..." : "Send Transmission"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
