"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import mascot from "@/public/mascotte.png";
import "./google-review-widget.css";

const invitationKey = "cafe-club:google-review-invited";
const reviewUrl = "https://search.google.com/local/writereview?placeid=ChIJZdHlJ5WZAhMRI7acpHwgzm4";

export default function GoogleReviewWidget() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"closed" | "invited" | "manual">("closed");
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const widget = useRef<HTMLElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const usedLauncher = useRef(false);
  const open = mode !== "closed";

  useEffect(() => {
    let cancelled = false;
    let launchTimer: number;
    const splash = document.querySelector(".club-splash")?.getAnimations()
      .find((animation) => "animationName" in animation && animation.animationName === "club-unveil");

    const schedule = () => {
      if (cancelled) return;
      launchTimer = window.setTimeout(() => setVisible(true), 5000);
    };

    if (splash) void splash.finished.then(schedule, schedule);
    else schedule();

    return () => {
      cancelled = true;
      window.clearTimeout(launchTimer);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      if (usedLauncher.current) return;
      try {
        if (sessionStorage.getItem(invitationKey)) return;
        sessionStorage.setItem(invitationKey, "1");
      } catch {
        // The launcher still works when browser storage is blocked.
      }
      setMode((current) => current === "closed" ? "invited" : current);
    }, reduced ? 0 : 400);
    return () => window.clearTimeout(timer);
  }, [visible]);

  useEffect(() => {
    if (mode !== "invited" || hovered || focused) return;
    const timer = window.setTimeout(() => {
      const element = widget.current;
      if (element?.contains(document.activeElement)) return;
      setMode("closed");
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [mode, hovered, focused]);

  useEffect(() => {
    if (!open) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !widget.current?.getClientRects().length) return;
      if (panel.current?.contains(document.activeElement)) launcher.current?.focus();
      setMode("closed");
    }
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open]);

  if (!visible) return null;

  return (
    <aside
      ref={widget}
      className="google-review font-sans"
      lang="fr"
      aria-label="Avis Google du Café Club"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <button
        ref={launcher}
        type="button"
        className="google-review-launcher"
        aria-label={open ? "Réduire l’invitation à donner un avis" : "Ouvrir l’invitation à donner un avis"}
        aria-expanded={open}
        aria-controls="google-review-panel"
        onClick={() => {
          usedLauncher.current = true;
          try {
            sessionStorage.setItem(invitationKey, "1");
          } catch {
            // The current page keeps the user's choice in memory.
          }
          setMode(open ? "closed" : "manual");
        }}
      >
        <span className="google-review-mascot">
          <Image src={mascot} alt="" sizes="(min-width: 1024px) 120px, (min-width: 640px) 98px, 70px" />
        </span>
      </button>
      <div ref={panel} id="google-review-panel" className="google-review-panel" data-open={open} inert={!open}>
        <div className="google-review-bubble">
          <button
            type="button"
            className="google-review-minus"
            aria-label="Réduire l’invitation"
            onClick={() => {
              launcher.current?.focus();
              setMode("closed");
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 12h14" />
            </svg>
          </button>
          <p className="google-review-title">Un café, un sourire, un avis&nbsp;?</p>
          <p className="google-review-copy">Partagez votre expérience avec nous.</p>
          <a className="google-review-link" href={reviewUrl} target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.4a4.6 4.6 0 0 1-2 3v2.6h3.3c1.9-1.8 2.9-4.4 2.9-7.5z" />
              <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.6c-.9.6-2.1 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2H2.9v2.7A10 10 0 0 0 12 22z" />
              <path fill="#FBBC05" d="M6.3 13.8a6 6 0 0 1 0-3.6V7.5H2.9a10 10 0 0 0 0 9z" />
              <path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.8A9.6 9.6 0 0 0 12 2a10 10 0 0 0-9.1 5.5l3.4 2.7A6 6 0 0 1 12 6z" />
            </svg>
            Donner mon avis sur Google
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        </div>
      </div>
    </aside>
  );
}
