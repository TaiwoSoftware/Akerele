
"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  {
    number: "01",
    name: "BillSplit",
    category: "FinTech / Payment",
    description:
      "Simplifying group payments and shared contributions. BillSplit makes it easier to create bills, share payment links, collect payments and track contributions.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://billsplitnomba.vercel.app/",
    accent: "#ff6b35",
    label: "GROUP PAYMENTS MADE SIMPLE",
  },
  {
    number: "02",
    name: "ByteEats",
    category: "FoodTech / Delivery",
    description:
      "A food delivery platform designed to bring customers and food businesses together through a seamless digital experience.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://byteeatsofficial.vercel.app/",
    accent: "#b4ed76",
    label: "A BETTER WAY TO ORDER FOOD",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Section heading animation
      gsap.from(".works-label", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".works-label",
          start: "top 90%",
          once: true,
        },
      });

      gsap.from(".works-title", {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".works-title",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".works-description", {
        x: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".works-description",
          start: "top 90%",
          once: true,
        },
      });

      // Project cards stagger animation
      gsap.from(".project-card", {
        y: 100,
        opacity: 0,
        scale: 0.96,
        duration: 1.1,
        stagger: 0.25,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 80%",
          once: true,
        },
      });

      // Project visual elements
      gsap.from(".project-visual-content", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 75%",
          once: true,
        },
      });

      // Technology tags
      gsap.from(".tech-tag", {
        y: 15,
        opacity: 0,
        stagger: 0.08,
        duration: 0.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".projects-grid",
          start: "top 65%",
          once: true,
        },
      });

      // Bottom section
      gsap.from(".works-footer", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".works-footer",
          start: "top 95%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="works"
      className="relative overflow-hidden bg-[#080808] px-6 py-28 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Heading */}
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="works-label mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#ff6b35]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[#ff6b35]">
                What I've built
              </span>
            </div>

            <h2 className="works-title text-5xl font-semibold tracking-tight md:text-7xl">
              Selected <span className="text-neutral-500">Works.</span>
            </h2>
          </div>

          <p className="works-description max-w-sm text-sm leading-7 text-neutral-500">
            A collection of products and digital experiences I've worked on,
            turning ideas into functional solutions.
          </p>
        </div>

        {/* Project cards */}
        <div className="projects-grid grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="project-card group overflow-hidden rounded-2xl border border-neutral-800 bg-[#101010] transition-colors duration-500 hover:border-neutral-600"
            >
              {/* Project visual */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name}`}
                className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden p-7 md:p-10"
                style={{
                  background: `radial-gradient(ellipse at 80% 20%, ${project.accent}20, transparent 60%), #151515`,
                }}
              >
                <div className="project-visual-content flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-neutral-500">
                    PROJECT / {project.number}
                  </span>

                  <span className="rounded-full border border-neutral-700 p-3 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="project-visual-content relative z-10">
                  <p
                    className="mb-4 text-[10px] font-medium tracking-[0.3em]"
                    style={{ color: project.accent }}
                  >
                    {project.label}
                  </p>

                  <h3 className="text-5xl font-bold tracking-tighter transition-transform duration-500 group-hover:translate-x-2 md:text-7xl">
                    {project.name}
                    <span style={{ color: project.accent }}>.</span>
                  </h3>

                  <div className="mt-7 h-px w-full bg-neutral-700/70" />

                  <div className="mt-4 flex items-center justify-between text-xs text-neutral-500">
                    <span>{project.category}</span>
                    <span className="transition-colors group-hover:text-white">
                      Explore project ↗
                    </span>
                  </div>
                </div>

                {/* Animated glow */}
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-70 blur-[90px] transition-all duration-700 group-hover:scale-[1.8] group-hover:opacity-100"
                  style={{ backgroundColor: project.accent + "35" }}
                />

                {/* Background decoration */}
                <div
                  className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full opacity-0 blur-[100px] transition-opacity duration-700 group-hover:opacity-40"
                  style={{ backgroundColor: project.accent }}
                />
              </a>

              {/* Project information */}
              <div className="p-7 md:p-9">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest text-neutral-500">
                    {project.category}
                  </span>

                  <span className="text-xs text-neutral-600">
                    {project.number} / 02
                  </span>
                </div>

                <p className="max-w-lg text-sm leading-7 text-neutral-400 md:text-base">
                  {project.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-neutral-800 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="tech-tag rounded-full border border-neutral-800 px-3 py-2 text-[10px] text-neutral-400 transition-all duration-300 hover:border-[#ff6b35] hover:text-[#ff6b35]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center gap-2 text-sm font-medium transition-colors hover:text-[#ff6b35]"
                  >
                    Live Preview
                    <ExternalLink
                      size={15}
                      className="transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom text */}
        <div className="works-footer mt-16 flex items-center justify-between border-t border-neutral-900 pt-7">
          <p className="text-xs tracking-widest text-neutral-600">
            MORE PROJECTS COMING SOON
          </p>

          <span className="text-xs text-neutral-600">
            02 PROJECTS
          </span>
        </div>
      </div>
    </section>
  );
}
