
"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Code2, Lightbulb, Rocket } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const principles = [
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "Always exploring new ideas, technologies, and better ways to solve problems.",
  },
  {
    icon: Code2,
    title: "Craft",
    description:
      "Writing thoughtful, maintainable code and creating experiences that feel intuitive.",
  },
  {
    icon: Rocket,
    title: "Growth",
    description:
      "Learning continuously, embracing challenges, and pushing beyond what I already know.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-content",
        { y: 35 },
        {
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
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
      id="about"
      className="relative overflow-hidden bg-[#0d0d0d] px-6 py-28 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Section heading */}
        <div className="about-content mb-16 flex items-center gap-3">
          <span className="h-[2px] w-10 bg-[#ff6b35]" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#ff6b35]">
            A little about me
          </span>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          {/* Main introduction */}
          <div className="about-content">
            <h2 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
              Building with
              <br />
              <span className="text-neutral-500">purpose.</span>
            </h2>

            <div className="mt-10 max-w-2xl space-y-6 text-base leading-8 text-neutral-400">
              <p>
                I'm Taiwo Akerele, a software engineer passionate about
                transforming ideas into meaningful digital experiences.
              </p>

              <p>
                I enjoy building products, exploring emerging technologies,
                and solving real-world problems through code. My interests
                span frontend and backend development, with a growing
                curiosity for the possibilities of modern technology.
              </p>

              <p>
                I believe great software is more than just code. It's about
                understanding problems, thinking creatively, and building
                solutions that make a difference.
              </p>
            </div>

            <a
              href="https://github.com/TaiwoSoftware"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 border-b border-[#ff6b35] pb-2 text-sm font-medium text-white transition-colors hover:text-[#ff6b35]"
            >
              Explore my GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Principles */}
          <div className="about-content flex flex-col justify-center">
            <p className="mb-8 text-xs uppercase tracking-[0.25em] text-neutral-600">
              What drives me
            </p>

            <div className="space-y-0">
              {principles.map((principle, index) => {
                const Icon = principle.icon;

                return (
                  <div
                    key={principle.title}
                    className="group flex gap-5 border-t border-neutral-800 py-7"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-neutral-800 text-[#ff6b35] transition-all duration-300 group-hover:border-[#ff6b35]/50 group-hover:bg-[#ff6b35]/10">
                      <Icon size={21} strokeWidth={1.7} />
                    </div>

                    <div>
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="text-lg font-medium">
                          {principle.title}
                        </h3>
                        <span className="text-[10px] text-neutral-700">
                          0{index + 1}
                        </span>
                      </div>

                      <p className="max-w-sm text-sm leading-7 text-neutral-500">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="about-content mt-24 border-t border-neutral-800 pt-8">
          <p className="text-sm tracking-wide text-neutral-600">
            NOT JUST WRITING CODE.
            <span className="ml-2 text-neutral-300">
              BUILDING WHAT'S NEXT.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
