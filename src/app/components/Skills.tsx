
"use client";

import { useEffect, useRef } from "react";
import { Code2, Layers3, Server, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const skillGroups = [
  {
    number: "01",
    title: "Frontend",
    description: "Building the visual side of the web.",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    number: "02",
    title: "Frameworks & Technologies",
    description: "Creating modern, responsive applications.",
    icon: Layers3,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "Backend",
    description: "Building the logic behind digital products.",
    icon: Server,
    skills: ["Node.js", "Express.js"],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const heading = sectionRef.current?.querySelector(".skills-heading");
      const cards = sectionRef.current?.querySelectorAll(".skill-card");

      if (!heading || !cards?.length) return;

      gsap.fromTo(
        heading,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cards[0],
            start: "top 90%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative overflow-hidden bg-[#080808] px-6 py-28 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="skills-heading mb-16">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#ff6b35]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#ff6b35]">
              My capabilities
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-5xl font-semibold tracking-tight md:text-7xl">
              Technical <span className="text-neutral-500">Arsenal.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-neutral-500">
              The technologies and tools I use to turn ideas into functional
              digital experiences.
            </p>
          </div>
        </div>

        <div className="skills-grid grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.number}
                className="skill-card group relative overflow-hidden rounded-2xl border border-neutral-800 bg-[#101010] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#ff6b35]/50 md:p-9"
              >
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-neutral-600">
                    CATEGORY / {group.number}
                  </span>

                  <div className="rounded-xl border border-neutral-800 p-3 text-[#ff6b35] transition-all duration-300 group-hover:border-[#ff6b35]/50 group-hover:bg-[#ff6b35]/10">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                </div>

                <h3 className="text-2xl font-semibold tracking-tight">
                  {group.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-neutral-500">
                  {group.description}
                </p>

                <div className="mt-9 space-y-3">
                  {group.skills.map((skill, index) => (
                    <div
                      key={skill}
                      className="flex items-center justify-between border-b border-neutral-800/80 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b35]" />
                        <span className="text-sm text-neutral-300 transition-colors group-hover:text-white">
                          {skill}
                        </span>
                      </div>

                      <span className="text-[10px] text-neutral-700">
                        0{index + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-[#ff6b35]/[0.04] blur-[60px] transition-all duration-700 group-hover:bg-[#ff6b35]/10" />
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-900 pt-7">
          <p className="text-xs tracking-widest text-neutral-600">
            ALWAYS LEARNING. ALWAYS EVOLVING.
          </p>

          <span className="flex items-center gap-2 text-xs text-neutral-500">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff6b35]" />
            Expanding my skill set
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </section>
  );
}
