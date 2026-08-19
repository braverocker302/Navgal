"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "NAV", href: "#nav-program" },
  { label: "R&D", href: "#research" },
  { label: "EDUCATION", href: "#education" },
  { label: "TEAM", href: "#team" },
  { label: "NEWS", href: "#news" },
  { label: "GALLERY", href: "#gallery" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMobileOpen(false);
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3.5 bg-[#05070B]/90 backdrop-blur-xl border-b border-[#F2F5F7]/10 shadow-lg shadow-black/50"
          : "py-6 bg-transparent"
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <Image
            src="/assets/branding/Secondary Logo.png"
            alt="Navgal Aerospace Logo"
            width={32}
            height={32}
            className={`transition-all duration-500 ${scrolled ? "w-7 h-7" : "w-8 h-8"}`}
          />
          <span
            className={`font-heading font-bold tracking-widest text-[#F2F5F7] transition-all duration-500 ${
              scrolled ? "text-sm" : "text-base"
            }`}
          >
            NAVGAL
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-label text-[#9AA6B2] hover:text-[#F2F5F7] transition-colors duration-300 relative group tracking-widest"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#D6A84F] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* Social Icons */}
          <div className="flex items-center gap-3 pl-2 border-l border-[#F2F5F7]/10">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/company/navgal-aerospace/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9AA6B2] hover:text-[#D6A84F] transition-colors p-1.5 rounded hover:bg-[#0B1220]"
              aria-label="Navgal LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 0 0 1.64-1.64 1.64 1.64 0 1 0-3.28 0c0 .91.73 1.64 1.64 1.64m1.37 9.74v-8.37H5.09v8.37h2.74z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/navgal_aero/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9AA6B2] hover:text-[#D85C32] transition-colors p-1.5 rounded hover:bg-[#0B1220]"
              aria-label="Navgal Instagram"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="text-label px-5 py-2 border border-[#F2F5F7]/20 text-[#F2F5F7] rounded hover:bg-[#0B1220] hover:border-[#D6A84F] hover:text-[#D6A84F] transition-all duration-300 font-semibold tracking-widest cursor-pointer"
          >
            CONTACT
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <span
            className={`w-6 h-px bg-[#F2F5F7] transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
          />
          <span
            className={`w-6 h-px bg-[#F2F5F7] transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-px bg-[#F2F5F7] transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-[#05070B]/95 backdrop-blur-2xl border-b border-[#F2F5F7]/10 transition-all duration-500 overflow-hidden ${
          mobileOpen ? "max-h-[550px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-label text-[#9AA6B2] hover:text-[#F2F5F7] transition-colors py-2 tracking-widest"
            >
              {link.label}
            </a>
          ))}

          <div className="flex items-center gap-4 py-2 border-t border-[#F2F5F7]/10 mt-2">
            <a
              href="https://www.linkedin.com/company/navgal-aerospace/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mono text-xs text-[#D7E0E8] flex items-center gap-2"
            >
              LinkedIn &rarr;
            </a>
            <a
              href="https://www.instagram.com/navgal_aero/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-mono text-xs text-[#D7E0E8] flex items-center gap-2"
            >
              Instagram &rarr;
            </a>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="text-label px-5 py-3 border border-[#F2F5F7]/20 text-[#F2F5F7] rounded text-center hover:bg-[#0B1220] transition-all mt-2 tracking-widest"
          >
            CONTACT
          </a>
        </div>
      </div>
    </header>
  );
}
