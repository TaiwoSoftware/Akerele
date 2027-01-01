
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { gsap } from "gsap";

import Projects from "./components/Projects";
import Skills from "./components/Skills";
import OngoingProjects from "./components/OngoingProjects";
import About from "./components/About";
import Contact from "./components/Contact";

const navigation = [
  "Home",
  "Works",
  "Skills",
  "Ongoing",
  "About",
  "Contact",
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      tl.from(".nav-item", {
        y: -25,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
      })
        .from(
          ".hero-label",
          { y: 30, opacity: 0, duration: 0.8 },
          "-=0.3",
        )
        .from(
          ".hero-title span",
          { y: 120, opacity: 0, stagger: 0.15, duration: 1.1 },
          "-=0.4",
        )
        .from(
          ".hero-description, .hero-actions",
          { y: 30, opacity: 0, stagger: 0.2, duration: 0.8 },
          "-=0.5",
        )
        .from(
          ".hero-footer",
          { opacity: 0, y: 20, duration: 0.8 },
          "-=0.3",
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Prevent background scrolling while mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu when the user presses Escape.
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-[#080808] text-white selection:bg-[#ff6b35] selection:text-black"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#ff6b35]/[0.07] blur-[130px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-orange-500/[0.04] blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 mx-auto flex max-w-[1500px] items-center justify-between px-6 py-7 md:px-12 lg:px-20">
        <Link
          href="/"
          onClick={closeMenu}
          className="nav-item text-xl font-bold tracking-tight"
        >
          Taiwo<span className="text-[#ff6b35]">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-10 md:flex">
          {navigation.map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-item text-sm text-neutral-400 transition-colors hover:text-[#ff6b35]"
            >
              {item}
            </Link>
          ))}
        </div>

        <a
          href="mailto:akereletaiwo255@gmail.com"
          className="nav-item hidden items-center gap-2 rounded-full border border-neutral-800 px-5 py-3 text-sm transition-all hover:border-[#ff6b35] hover:text-[#ff6b35] sm:flex"
        >
          Let's talk <ArrowUpRight size={16} />
        </a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="relative z-[60] rounded-lg border border-neutral-800 p-2 text-white transition-colors hover:border-[#ff6b35] hover:text-[#ff6b35] md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile navigation overlay */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-[#080808] px-8 transition-all duration-500 ease-in-out md:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-5 opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute left-8 top-28 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#ff6b35]" />
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Navigation
          </span>
        </div>

        <div className="flex flex-col">
          {navigation.map((item, index) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={`mobile-nav-link border-b border-neutral-800/80 py-4 text-4xl font-semibold tracking-tight transition-all duration-300 hover:translate-x-3 hover:text-[#ff6b35] ${
                menuOpen
                  ? "translate-x-0 opacity-100"
                  : "translate-x-8 opacity-0"
              }`}
              style={{
                transitionDelay: menuOpen ? `${index * 70}ms` : "0ms",
              }}
            >
              <span className="mr-4 text-xs font-normal text-[#ff6b35]">
                0{index + 1}
              </span>
              {item}
            </Link>
          ))}
        </div>

        <a
          href="mailto:akereletaiwo255@gmail.com"
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
          className="mt-10 inline-flex w-fit items-center gap-3 text-sm text-neutral-400 transition-colors hover:text-[#ff6b35]"
        >
          Let's talk
          <ArrowUpRight size={17} />
        </a>

        <p className="absolute bottom-10 left-8 text-xs tracking-widest text-neutral-600">
          © 2027 TAIWO AKERELE
        </p>
      </div>

      {/* Hero */}
      <section
        id="home"
        className="relative z-10 mx-auto flex min-h-[calc(100vh-100px)] max-w-[1500px] flex-col justify-center px-6 pb-24 pt-16 md:px-12 lg:px-20"
      >
        <div className="max-w-5xl">
          <div className="hero-label mb-9 flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff6b35]" />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
              Software Engineer · Nigeria
            </span>
          </div>

          <h1 className="hero-title overflow-hidden text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.95] tracking-[-0.075em]">
            <span className="block">Building</span>
            <span className="block">
              Digital <span className="text-[#ff6b35]">Things.</span>
            </span>
          </h1>

          <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <p className="hero-description max-w-xl text-base leading-8 text-neutral-400 md:text-lg">
              Hey, I'm <span className="text-white">Taiwo Akerele</span> — a
              software engineer passionate about transforming ideas into
              meaningful digital experiences. I build products, explore emerging
              technologies and solve real-world problems through code.
            </p>

            <div className="hero-actions flex shrink-0 flex-wrap items-center gap-4">
              <Link
                href="#works"
                className="group flex items-center gap-3 rounded-full bg-[#ff6b35] px-7 py-4 text-sm font-semibold text-black transition-all hover:bg-white"
              >
                Explore my work
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <a
                href="mailto:hello@akerele.xyz"
                className="rounded-full border border-neutral-800 px-7 py-4 text-sm text-white transition-all hover:border-white"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>

        {/* Hero footer */}
        <div className="hero-footer absolute bottom-8 left-6 right-6 flex items-center justify-between border-t border-neutral-800/80 pt-6 md:left-12 md:right-12 lg:left-20 lg:right-20">
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/TaiwoSoftware"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-neutral-500 transition-colors hover:text-[#ff6b35]"
            >
              <span className="text-sm font-bold">GH</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-neutral-500 transition-colors hover:text-[#ff6b35]"
            >
              <span className="text-sm font-bold">in</span>
            </a>
          </div>

          <div className="hidden items-center gap-2 text-xs uppercase tracking-widest text-neutral-600 sm:flex">
            <ArrowDown size={14} />
            Scroll to explore
          </div>

          <p className="text-xs text-neutral-600">© 2027 Taiwo Akerele</p>
        </div>
      </section>

      {/* Portfolio sections */}
      <Projects />
      <Skills />
      <OngoingProjects />
      <About />
      <Contact />
    </main>
  );
}
