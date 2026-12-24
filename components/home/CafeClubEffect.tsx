"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

const photos = [
  { file: "apres", label: "Chez CAFÉ CLUB", alt: "Le personnage sourit avec son café CAFÉ CLUB et son croissant." },
  { file: "avant", label: "Loin de CAFÉ CLUB", alt: "Le même personnage, fatigué, sans café." },
];

export default function CafeClubEffect() {
  const [position, setPosition] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const interacted = useRef(false);
  const animation = useRef(0);

  function stopDemo() {
    interacted.current = true;
    cancelAnimationFrame(animation.current);
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!frame.current || motion.matches || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (interacted.current || motion.matches) return;
      const start = performance.now();
      function demonstrate(now: number) {
        const progress = Math.min(1, (now - start) / 1400);
        setPosition(50 + 12 * Math.sin(Math.PI * progress) ** 2);
        if (progress < 1) animation.current = requestAnimationFrame(demonstrate);
      }
      animation.current = requestAnimationFrame(demonstrate);
    }, { threshold: 0.35 });
    observer.observe(frame.current);
    function motionChanged() {
      if (motion.matches && !interacted.current) {
        cancelAnimationFrame(animation.current);
        setPosition(50);
      }
    }
    motion.addEventListener("change", motionChanged);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animation.current);
      motion.removeEventListener("change", motionChanged);
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    setPosition(Math.max(0, Math.min(100, (event.clientX - left) / width * 100)));
  }

  return (
    <section id="effet-cafe-club" className="home-section cafe-effect" aria-labelledby="effect-title">
      <div className="club-shell grid items-center justify-items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="text-center md:text-left" data-reveal>
          <svg aria-hidden="true" viewBox="0 0 96 88" className="mx-auto mb-5 w-12 text-(--club-yellow) md:mx-0">
            <use href="#club-bean" />
          </svg>
          <h2 id="effect-title">L’effet <span className="block text-(--club-yellow)">CAFÉ CLUB.</span></h2>
          <p className="mt-6 font-serif text-[clamp(1.45rem,3vw,2.45rem)] italic">Un café peut tout changer.</p>
          <p className="mt-3 text-white/85">Faites glisser le curseur et découvrez la différence.</p>
        </div>
        <div className="grid w-full max-w-[30rem] justify-items-center gap-6" data-reveal>
          <div ref={frame} className="effect-frame" style={{ "--split": `${position}%` } as CSSProperties}
            onPointerDown={(event) => {
              if (!event.isPrimary || event.button !== 0) return;
              if (event.pointerType === "mouse") event.preventDefault();
              stopDemo();
              input.current?.focus({ preventScroll: true });
              event.currentTarget.setPointerCapture(event.pointerId);
              move(event);
            }}
            onPointerMove={(event) => {
              if (event.isPrimary && event.currentTarget.hasPointerCapture(event.pointerId)) move(event);
            }}
          >
            {photos.map(({ file, label, alt }) => (
              <div key={file} className={`effect-photo effect-${file}`}>
                <Image fill src={`/images/experience/${file}.png`} alt={alt} draggable={false}
                  sizes="(max-width: 520px) 94vw, (max-width: 767px) 480px, (max-width: 1100px) 45vw, 480px" />
                <span>{label}</span>
              </div>
            ))}
            <input ref={input} className="sr-only" type="range" min="0" max="100" value={Math.round(position)}
              aria-label="Part visible de la photo avant le café"
              aria-valuetext={`${Math.round(position)} % avant, ${100 - Math.round(position)} % après`}
              onFocus={stopDemo} onChange={(event) => { stopDemo(); setPosition(event.target.valueAsNumber); }} />
            <div className="effect-divider" aria-hidden="true">
              <span className="effect-handle">
                <svg viewBox="0 0 32 24" width="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 12H4l5-5m-5 5 5 5m10-5h9l-5-5m5 5-5 5" />
                </svg>
              </span>
            </div>
          </div>
          <a className="club-button club-primary" href="#carte">Moi aussi, j’en veux ! <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
