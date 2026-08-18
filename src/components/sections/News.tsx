"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { NewsPostItem } from "@/types/cms";
import { INITIAL_CMS_SEED } from "@/lib/cms/initialSeed";

gsap.registerPlugin(ScrollTrigger);

interface NewsProps {
  posts?: NewsPostItem[];
}

export default function News({ posts = INITIAL_CMS_SEED.news_posts }: NewsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".news-content",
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

  return (
    <section ref={sectionRef} id="news" className="relative py-28 lg:py-40">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="news-content">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-titanium" />
            <span className="text-label text-platinum uppercase">
              News & Updates
            </span>
          </div>
          <h2 className="heading-section max-w-3xl mb-12 text-lunar-white">
            Latest from <span className="text-ice-white font-semibold">Navgal Aerospace</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {posts.map((item) => (
              <article
                key={item.id || item.slug}
                className="glass-card p-6 border border-lunar-white/10 hover:border-[#D6A84F]/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-mono text-[#D6A84F] text-[9px] px-2 py-0.5 rounded bg-space-navy border border-lunar-white/10 font-medium">
                      {item.category}
                    </span>
                    <span className="text-mono text-moon-gray/50 text-[10px]">{item.published_date}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-sm text-lunar-white mb-3 group-hover:text-ice-white transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-moon-gray leading-relaxed">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="section-divider mt-28 max-w-4xl mx-auto" />
    </section>
  );
}
