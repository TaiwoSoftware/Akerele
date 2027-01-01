
"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-content",
        { y: 35 },
        {
          y: 0,
          duration: 1,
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
      id="contact"
      className="relative overflow-hidden bg-[#080808] px-6 py-32 text-white md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-[#ff6b35]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-[1500px]">
        <div className="contact-content mb-16 flex items-center gap-3">
          <span className="h-[2px] w-10 bg-[#ff6b35]" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#ff6b35]">
            Get in touch
          </span>
        </div>

        <div className="contact-content max-w-5xl">
          <p className="mb-6 text-sm text-neutral-500">
            Have an idea? Let's make it happen.
          </p>

          <h2 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-8xl">
            Let's build
            <br />
            something
            <br />
            <span className="text-[#ff6b35]">meaningful.</span>
          </h2>

          <p className="mt-9 max-w-xl text-base leading-8 text-neutral-500">
            I'm always interested in meaningful projects, creative
            collaborations, and conversations about technology. Have
            something in mind? I'd love to hear from you.
          </p>

          <a
            href="mailto:hello@akerele.xyz"
            className="mt-12 inline-flex items-center gap-4 rounded-full bg-[#ff6b35] px-7 py-4 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            <Mail size={18} />
            Say Hello
            <ArrowUpRight size={18} />
          </a>

          <p className="mt-5 text-sm text-neutral-600">
            hello@akerele.xyz
          </p>
        </div>

        {/* Social links */}
        <div className="contact-content mt-28 flex flex-col justify-between gap-8 border-t border-neutral-800 pt-8 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-neutral-600">
              Find me online
            </p>

            <div className="flex gap-6">
              <a
                href="https://github.com/TaiwoSoftware"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-400 transition-colors hover:text-[#ff6b35]"
              >
                GitHub <ArrowUpRight className="inline" size={13} />
              </a>
            </div>
          </div>

          <a
            href="mailto:hello@akerele.xyz"
            className="text-sm text-neutral-400 transition-colors hover:text-[#ff6b35]"
          >
            hello@akerele.xyz
          </a>
        </div>

        {/* Footer */}
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-neutral-900 pt-7 text-xs text-neutral-600 md:flex-row">
          <p>© 2027 Taiwo Akerele. All rights reserved.</p>

          <p>Designed & built with intention.</p>
        </div>
      </div>
    </section>
  );
}
