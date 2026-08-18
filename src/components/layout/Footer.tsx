import Image from "next/image";
import { SiteSettings } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";

const FOOTER_LINKS = {
  Company: [
    { label: "About", href: "#about" },
    { label: "Team", href: "#team" },
    { label: "Careers", href: "#careers" },
    { label: "News", href: "#news" },
  ],
  Technology: [
    { label: "NAV Program", href: "#nav-program" },
    { label: "Propulsion", href: "#technology" },
    { label: "R&D", href: "#research" },
  ],
  Programs: [
    { label: "Education", href: "#education" },
    { label: "Gallery", href: "#gallery" },
    { label: "Partners", href: "#partners" },
  ],
};

interface FooterProps {
  settings?: SiteSettings;
}

export default function Footer({ settings = INITIAL_CMS_SEED.site_settings }: FooterProps) {
  return (
    <footer className="relative bg-deep-space border-t border-lunar-white/10">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand & Social */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/branding/Secondary Logo.png"
                alt="Navgal Aerospace"
                width={28}
                height={28}
              />
              <span className="font-heading font-semibold tracking-wider text-lg text-lunar-white">
                {settings.company_name}
              </span>
            </div>
            <p className="text-moon-gray text-sm leading-relaxed max-w-sm">
              {settings.footer_text}
            </p>

            {/* Official Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {settings.social_links.linkedin && (
                <a
                  href={settings.social_links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3.5 py-2 rounded bg-space-navy/80 border border-lunar-white/10 text-platinum hover:text-ice-white hover:border-[#D6A84F] transition-all duration-300 text-xs font-medium group"
                >
                  <svg className="w-3.5 h-3.5 text-[#D6A84F] transition-colors" fill="currentColor" viewBox="0 0 24 24">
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
                  className="flex items-center gap-2 px-3.5 py-2 rounded bg-space-navy/80 border border-lunar-white/10 text-platinum hover:text-ice-white hover:border-[#D85C32] transition-all duration-300 text-xs font-medium group"
                >
                  <svg className="w-3.5 h-3.5 text-[#D85C32] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-label text-platinum font-semibold mb-4 uppercase">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-moon-gray hover:text-ice-white transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="section-divider mt-12 mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-moon-gray/60">
          <p>{settings.copyright}</p>
          <p className="text-mono text-platinum/60">BUILDING TOWARD SPACE — ONE NAV SYSTEM AT A TIME</p>
        </div>
      </div>
    </footer>
  );
}
