"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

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

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    enquiryType: "",
    organization: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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

    // Simulate submission handling
    await new Promise((resolve) => setTimeout(resolve, 800));

    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <section ref={sectionRef} id="contact" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="contact-content max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-titanium" />
              <span className="text-label text-platinum">
                Communication
              </span>
              <div className="w-8 h-px bg-titanium" />
            </div>
            <h2 className="heading-section text-lunar-white">
              Get in <span className="text-ice-white font-semibold">Touch</span>
            </h2>
            <p className="text-sm text-moon-gray mt-3">
              Direct all official inquiries regarding propulsion programs, partnerships, and operations.
            </p>

            {/* Social Channels */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <a
                href="https://www.linkedin.com/company/navgal-aerospace/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-space-navy border border-lunar-white/15 text-platinum hover:text-ice-white hover:border-titanium transition-all text-xs font-medium"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 0 0 1.64-1.64 1.64 1.64 0 1 0-3.28 0c0 .91.73 1.64 1.64 1.64m1.37 9.74v-8.37H5.09v8.37h2.74z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.instagram.com/navgal_aero/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded bg-space-navy border border-lunar-white/15 text-platinum hover:text-ice-white hover:border-titanium transition-all text-xs font-medium"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {submitted ? (
            <div className="glass-card p-12 text-center border border-green-500/30">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-green-400/40 bg-green-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-lg text-lunar-white mb-2">
                Message Received
              </h3>
              <p className="text-sm text-moon-gray">
                Thank you for contacting Navgal Aerospace. Our team will review your inquiry shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6 border border-lunar-white/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="text-mono text-platinum text-[10px] mb-2 block font-medium">
                    NAME *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-deep-space border border-lunar-white/15 rounded px-4 py-3 text-sm text-lunar-white placeholder:text-moon-gray/40 focus:border-titanium focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="text-mono text-platinum text-[10px] mb-2 block font-medium">
                    EMAIL *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-deep-space border border-lunar-white/15 rounded px-4 py-3 text-sm text-lunar-white placeholder:text-moon-gray/40 focus:border-titanium focus:outline-none transition-colors"
                    placeholder="your@organization.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Enquiry Type */}
                <div>
                  <label htmlFor="contact-type" className="text-mono text-platinum text-[10px] mb-2 block font-medium">
                    ENQUIRY TYPE *
                  </label>
                  <select
                    id="contact-type"
                    required
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full bg-deep-space border border-lunar-white/15 rounded px-4 py-3 text-sm text-lunar-white focus:border-titanium focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" disabled>
                      Select enquiry category
                    </option>
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-deep-space">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Organization */}
                <div>
                  <label htmlFor="contact-org" className="text-mono text-platinum text-[10px] mb-2 block font-medium">
                    ORGANIZATION
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full bg-deep-space border border-lunar-white/15 rounded px-4 py-3 text-sm text-lunar-white placeholder:text-moon-gray/40 focus:border-titanium focus:outline-none transition-colors"
                    placeholder="Company or institution (optional)"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="text-mono text-platinum text-[10px] mb-2 block font-medium">
                  MESSAGE *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-deep-space border border-lunar-white/15 rounded px-4 py-3 text-sm text-lunar-white placeholder:text-moon-gray/40 focus:border-titanium focus:outline-none transition-colors resize-none"
                  placeholder="Detail your inquiry, project scope, or partnership proposal..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-space-navy border border-lunar-white/20 text-ice-white font-heading text-sm tracking-wide rounded hover:bg-dark-slate hover:border-titanium transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? "Transmitting..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
