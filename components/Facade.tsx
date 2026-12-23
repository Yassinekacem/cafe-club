"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import facade from "@/public/facade.webp";
import "./facade.css";

export default function Facade() {
  const front = useRef<HTMLDivElement>(null);
  const tap = useRef<{ x: number; y: number; scroll: number } | null>(null);

  useEffect(() => {
    const element = front.current;
    const hero = element?.closest<HTMLElement>(".club-hero");
    if (!element || !hero || !window.IntersectionObserver) return;

    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const splash = document.querySelector(".club-splash")?.getAnimations()[0];
    let ready = !splash;
    let visible = false;
    let frame = 0;
    let disposed = false;

    function updateDepth() {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      hero?.style.setProperty("--depth", String(progress));
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(updateDepth);
    }

    function sync() {
      if (disposed || !hero) return;
      const active = motion.matches && ready && visible && !document.hidden;
      hero.toggleAttribute("data-motion", motion.matches);
      hero.toggleAttribute("data-playing", active);
      if (active) {
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
      } else {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        cancelAnimationFrame(frame);
        frame = 0;
        element?.removeAttribute("data-lit");
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.05;
      sync();
    }, { threshold: 0.05 });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    sync();

    // A cancelled splash must also release the entrance.
    const release = () => {
      ready = true;
      sync();
    };
    splash?.finished.then(release, release);

    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      hero.removeAttribute("data-motion");
      hero.removeAttribute("data-playing");
      hero.style.removeProperty("--depth");
    };
  }, []);

  return (
    <div ref={front} className="club-front relative isolate w-full self-end justify-self-center">
      <button
        type="button"
        className="club-building relative block w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300"
        aria-label="Illuminer l’enseigne du Café Club"
        onPointerDown={(event) => {
          tap.current = { x: event.clientX, y: event.clientY, scroll: window.scrollY };
        }}
        onPointerCancel={() => { tap.current = null; }}
        onClick={(event) => {
          const start = tap.current;
          tap.current = null;
          if (event.detail && (!start || Math.abs(window.scrollY - start.scroll) > 2 ||
            Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8)) return;
          const element = front.current;
          if (element?.closest("[data-playing]") && !element.hasAttribute("data-lit")) {
            element.setAttribute("data-lit", "");
          }
        }}
      >
        <Image
          src={facade}
          alt="La devanture du Café Club, son store rayé jaune et blanc et son entrée vitrée"
          preload
          fetchPriority="high"
          sizes="(max-width: 472px) 88vw, (max-width: 895px) 416px, min(42vw, 56vh, 736px)"
          className="block h-auto w-full"
          onLoad={({ currentTarget }) => {
            // Reuse the exact responsive image already fetched by Next.js.
            front.current?.style.setProperty("--silhouette", `url("${currentTarget.currentSrc}")`);
          }}
        />
        <span aria-hidden="true" className="club-reflection" />
        <span aria-hidden="true" className="club-light" />
        <span aria-hidden="true" className="club-light club-touch" />
        <svg
          aria-hidden="true"
          viewBox="0 0 80 84"
          className="club-rays absolute top-[2%] left-[42%] w-[14%] overflow-visible fill-(--club-yellow)"
        >
          <g><path d="M5 36Q26 -4 33 3T5 36" /></g>
          <g><path d="M15 51Q71 16 72 28T15 51" /></g>
          <g><path d="M16 63Q66 62 62 72T16 63" /></g>
          <g className="club-dust" onAnimationEnd={() => front.current?.removeAttribute("data-lit")}>
            <circle cx="-146" cy="10" r="3" />
            <circle cx="-156" cy="60" r="2" />
            <circle cx="-122" cy="124" r="3" />
            <circle cx="-66" cy="-12" r="2" />
            <circle cx="-8" cy="101" r="2.5" />
          </g>
        </svg>
      </button>
    </div>
  );
}
