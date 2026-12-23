"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/public/logo.png";

const links = [
  { id: "accueil", label: "Accueil" },
  { id: "carte", label: "Notre carte" },
  { id: "incontournables", label: "Incontournables" },
  { id: "a-propos", label: "À propos" },
  { id: "retrouvez-nous", label: "Retrouvez-nous" },
];

export default function Navbar() {
  const isHome = usePathname() === "/";
  const homeAnchor = isHome ? "#" : "/#";
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("accueil");

  useEffect(() => {
    const bar = header.current;
    if (!bar) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    // Une ancre sans section correspondante ne doit pas activer son lien.
    const sections = (isHome ? links : [])
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null);
    let previousProgress = -1;
    const syncScroll = () => {
      if (sections.length > 1 || previousProgress === -1) {
        const marker = window.innerHeight * 0.25;
        const current = sections.findLast(
          (section) => section.getBoundingClientRect().top <= marker,
        );
        setActive(current?.id ?? "");
      }

      const progress = Math.min(1, Math.max(0, window.scrollY / 96));
      if (progress !== previousProgress) {
        bar.style.setProperty("--scroll", String(progress));
        previousProgress = progress;
      }
    };

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", syncScroll);
      desktop.removeEventListener("change", close);
    };
  }, [isHome]);

  return (
    <header
      ref={header}
      lang="fr"
      className="club-header fixed inset-x-0 top-0 z-50 font-sans text-white"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <style>{`
        :root {
          --club-navy: #032454;
          --club-blue: #082B91;
          --club-yellow: #FFD600;
          --club-gutter: clamp(1.25rem, 7vw, 7.5rem);
          --club-width: 90rem;
          --club-header: clamp(5.875rem, 7.45vw, 7.625rem);
          --club-ease: cubic-bezier(.22, 1, .36, 1);
          scroll-padding-top: var(--club-header);
        }
        .club-shell {
          width: min(var(--club-width), 100% - 2 * var(--club-gutter));
          margin-inline: auto;
        }
        .club-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: clamp(3.375rem, 3.9vw, 3.625rem);
          padding: .8em 1.5em;
          gap: .6em;
          border-radius: 999px;
          font-size: clamp(.875rem, 1.13vw, 1.0625rem);
          font-weight: 620;
          line-height: 1.25;
          white-space: nowrap;
          transition: transform .25s var(--club-ease), background-color .25s, color .25s;
        }
        .club-primary { background: var(--club-yellow); color: var(--club-navy); }
        .club-secondary { border: 1px solid white; color: white; }
        .club-header .club-button {
          min-height: clamp(2.875rem, 3.35vw, 3rem);
          padding: .7em 1.35em;
          font-size: clamp(.875rem, 1.04vw, .975rem);
          font-weight: 580;
        }
        :is(.club-header, .club-shell) :focus-visible {
          outline: 3px solid white;
          outline-offset: 4px;
        }
        @media (hover: hover) {
          .club-button:hover { transform: translateY(-2px); }
          .club-primary:hover { background: white; }
          .club-secondary:hover { background: white; color: var(--club-navy); }
        }
        .club-button:active { transform: scale(.98); }
        .club-header {
          --scroll: 0;
          height: calc(var(--club-header) - 1.375rem * var(--scroll));
          transition: height .24s var(--club-ease);
        }
        .club-header::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: rgb(3 36 84 / 82%);
          backdrop-filter: blur(18px);
          border-bottom: 1px solid rgb(255 255 255 / 10%);
          opacity: var(--scroll);
          transition: opacity .24s ease-out;
        }
        @media (width < 64rem) {
          :root {
            --club-header: 5.25rem;
            --club-gutter: clamp(1.25rem, 6vw, 4rem);
          }
          .club-button { min-height: 3.125rem; }
          .club-menu {
            position: absolute;
            inset: 100% var(--club-gutter) auto;
            max-height: calc(100dvh - var(--club-header) - 1rem);
            overflow-y: auto;
            border-radius: 1.5rem;
            background: rgb(3 36 84 / 90%);
            backdrop-filter: blur(24px);
            padding: 1.25rem;
            transition: opacity .25s, transform .3s var(--club-ease), visibility .25s;
          }
          .club-menu[data-open="false"] {
            visibility: hidden;
            opacity: 0;
            transform: translateY(-.5rem);
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          html { scroll-behavior: smooth; }
        }
        @media (prefers-reduced-motion: reduce) {
          .club-header, .club-header::before, .club-header *, .club-button {
            transition: none;
          }
          .club-button:is(:hover, :active) { transform: none; }
        }
      `}</style>
      {open && (
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-(--club-navy)/55 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <div className="club-shell flex h-full items-center justify-between">
        {/* Le PNG est opaque. Seul son fond bleu se fond dans la navigation. */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="club-logo" colorInterpolationFilters="sRGB">
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.15 0 0 0 -0.06" />
          </filter>
        </svg>
        <a
          href={`${homeAnchor}accueil`}
          aria-label="Café Club — Accueil"
          onClick={() => setOpen(false)}
          className="-ml-[calc(var(--club-header)*.1)] aspect-square h-[94%] shrink-0 lg:h-[98.5%]"
        >
          <Image
            src={logo}
            alt="Café Club"
            loading="eager"
            sizes="(min-width: 1024px) 120px, 80px"
            className="h-auto w-full [filter:url(#club-logo)]"
          />
        </a>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="club-menu"
          onClick={() => setOpen((visible) => !visible)}
          className="-mr-2 grid size-12 cursor-pointer place-content-center gap-1.5 rounded-full hover:text-(--club-yellow) lg:hidden"
        >
          <span className={`h-0.5 w-7 rounded-full bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-7 rounded-full bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-7 rounded-full bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
        <nav
          id="club-menu"
          data-open={open}
          aria-label="Navigation principale"
          className="club-menu flex flex-col items-center gap-5 lg:flex-row"
        >
          <ul className="flex flex-col items-center gap-1 lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:flex-row lg:gap-[clamp(1.5rem,2.8vw,3rem)]">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`${homeAnchor}${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={isHome && active === id ? "location" : undefined}
                  className="group relative block py-3 text-base font-medium whitespace-nowrap transition-colors hover:text-(--club-yellow) lg:text-[clamp(.875rem,1.12vw,1.0625rem)] lg:font-[450]"
                >
                  {label}
                  <span className="absolute inset-x-1/4 bottom-1 h-0.5 scale-x-0 rounded-full bg-(--club-yellow) motion-safe:transition-transform group-hover:scale-x-100 group-aria-[current=location]:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <a className="club-button club-primary group" href={`${homeAnchor}carte`} onClick={() => setOpen(false)}>
            Découvrir le menu
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-[1.15em] motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
              <path d="M5 19 19 5M6 5h13v13" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  );
}
