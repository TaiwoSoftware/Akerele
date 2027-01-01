
"use client";

import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Code2,
  Rocket,
  GraduationCap,
  Clock3,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ongoingProjects = [
  {
    number: "01",
    name: "School CBT Platform",
    category: "Education Technology",
    description:
      "A computer-based testing platform designed to simplify examination management for schools. The goal is to give administrators and teachers the tools to manage classes, subjects, students and examinations in one place.",
    status: "In Development",
    stack: ["Next.js", "TypeScript", "Node.js", "Express.js"],
    features: [
      "Admin dashboard and management",
      "Teacher registration and management",
      "Class and subject management",
      "Computer-based examination system",
    ],
  },
];

export default function OngoingProjects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".ongoing-heading", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".ongoing-heading",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".ongoing-card", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".ongoing-card",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".ongoing-feature", {
        x: 25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ongoing-features",
          start: "top 90%",
          once: true,
        },
      });

      gsap.from(".ongoing-tech", {
        y: 15,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".ongoing-tech-list",
          start: "top 90%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ongoing"
      className="relative overflow-hidden bg-[#080808] px-6 py-28 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Heading */}
        <div className="ongoing-heading mb-16">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#ff6b35]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#ff6b35]">
              Beyond the finished products
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-5xl font-semibold tracking-tight md:text-7xl">
              Currently <span className="text-neutral-500">Building.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-neutral-500">
              Not everything is finished yet. Here's a look at what I'm
              currently working on and bringing to life.
            </p>
          </div>
        </div>

        {/* Projects */}
        <div className="space-y-8">
          {ongoingProjects.map((project) => (
            <article
              key={project.number}
              className="ongoing-card group relative overflow-hidden rounded-3xl border border-neutral-800 bg-[#101010] p-7 transition-all duration-500 hover:border-neutral-600 md:p-12"
            >
              {/* Background glow */}
              <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#ff6b35]/[0.07] blur-[120px] transition-all duration-700 group-hover:bg-[#ff6b35]/[0.12]" />

              <div className="relative z-10 grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
                {/* Project information */}
                <div>
                  <div className="mb-10 flex flex-wrap items-center gap-4">
                    <span className="text-xs tracking-[0.2em] text-neutral-600">
                      PROJECT / {project.number}
                    </span>

                    <span className="flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs text-orange-400">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-400" />
                      {project.status}
                    </span>
                  </div>

                  <div className="mb-6 flex items-center gap-3 text-[#ff6b35]">
                    <GraduationCap size={22} />
                    <span className="text-xs uppercase tracking-[0.2em]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="max-w-xl text-4xl font-semibold tracking-tight md:text-6xl">
                    {project.name}
                    <span className="text-[#ff6b35]">.</span>
                  </h3>

                  <p className="mt-7 max-w-xl text-sm leading-8 text-neutral-400 md:text-base">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="ongoing-tech-list mt-10">
                    <p className="mb-5 text-xs uppercase tracking-[0.2em] text-neutral-600">
                      Technologies
                    </p>

                    <div className="flex flex-wrap gap-3">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="ongoing-tech rounded-full border border-neutral-800 bg-black/30 px-4 py-2.5 text-xs text-neutral-300 transition-colors hover:border-[#ff6b35]/50 hover:text-[#ff6b35]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="rounded-2xl border border-neutral-800 bg-black/30 p-7 md:p-9">
                  <div className="mb-10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Rocket size={19} className="text-[#ff6b35]" />
                      <h4 className="text-sm font-semibold">
                        Project Highlights
                      </h4>
                    </div>

                    <span className="text-xs text-neutral-600">
                      IN PROGRESS
                    </span>
                  </div>

                  <div className="ongoing-features space-y-6">
                    {project.features.map((feature, index) => (
                      <div
                        key={feature}
                        className="ongoing-feature flex items-start gap-4"
                      >
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-800 text-xs text-[#ff6b35]">
                          0{index + 1}
                        </span>

                        <p className="pt-1 text-sm leading-6 text-neutral-400">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 border-t border-neutral-800 pt-7">
                    <div className="flex items-center gap-3 text-xs text-neutral-500">
                      <Clock3 size={16} className="text-[#ff6b35]" />
                      <span>Currently under active development</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="relative z-10 mt-12 flex items-center justify-between border-t border-neutral-800 pt-7">
                <div className="flex items-center gap-3 text-xs text-neutral-500">
                  <Code2 size={16} />
                  <span>Building something meaningful.</span>
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-neutral-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ff6b35]"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
