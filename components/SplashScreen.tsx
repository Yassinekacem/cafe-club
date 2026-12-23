"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import logo from "@/public/logo.png";
import "./splash.css";

function stopSound(audio: HTMLAudioElement, context: AudioContext | null) {
  audio.pause();
  audio.currentTime = 0;
  if (context && context.state !== "closed") void context.close().catch(() => {});
}

export default function SplashScreen() {
  const splashRef = useRef<HTMLButtonElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const started = useRef(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const splash = splashRef.current;
    const audio = audioRef.current;
    if (!splash || !audio) return;

    const background = document.querySelectorAll<HTMLElement>(
      "body > header:not([inert]), body > main:not([inert])",
    );
    background.forEach((element) => { element.inert = true; });
    splash.focus({ preventScroll: true });

    const stop = () => stopSound(audio, contextRef.current);
    window.addEventListener("pagehide", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      background.forEach((element) => { element.inert = false; });
      window.removeEventListener("pagehide", stop);
      document.removeEventListener("visibilitychange", stop);
      stop();
    };
  }, [closed]);

  function openMenu() {
    const splash = splashRef.current;
    const audio = audioRef.current;
    if (!splash || started.current) return;
    started.current = true;
    splash.dataset.opening = "true";

    const animation = splash.getAnimations().find(
      (item) => "animationName" in item && item.animationName === "club-unveil",
    );
    const finish = () => {
      if (audio) stopSound(audio, contextRef.current);
      setClosed(true);
    };
    if (!animation) return finish();
    void animation.finished.then(finish, finish);

    if (!audio) return;
    const reportError = (error: unknown) => {
      if (process.env.NODE_ENV === "development" && splash.isConnected) {
        console.warn("[Splash] Échec de lecture de mmm.mp3", error);
      }
    };

    try {
      audio.volume = 0.8;
      // Some mobile browsers keep the media element at full volume.
      if (audio.volume !== 0.8 && window.AudioContext) {
        const context = new AudioContext();
        contextRef.current = context;
        const gain = context.createGain();
        gain.gain.value = 0.8;
        context.createMediaElementSource(audio).connect(gain).connect(context.destination);
        void context.resume().catch(reportError);
      }

      void audio.play().then(() => {
        if (!splash.isConnected || animation.playState !== "running") {
          stopSound(audio, contextRef.current);
        }
      }).catch(reportError);
    } catch (error) {
      reportError(error);
    }
  }

  if (closed) return null;

  return (
    <button
      ref={splashRef}
      type="button"
      lang="fr"
      className="club-splash font-sans"
      onClick={openMenu}
    >
      <audio ref={audioRef} src="/sounds/mmm.mp3" preload="auto" hidden />
      <span className="club-mark">
        <Image
          src={logo}
          alt="Café Club"
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 540px) 76vw, 420px"
        />
        <svg
          viewBox="0 0 420 420"
          fill="none"
          stroke="white"
          strokeLinecap="round"
          strokeWidth="3"
        >
          <defs>
            {/* Remove the opaque blue backing while retaining the white and gold ink. */}
            <filter id="splash-ink" colorInterpolationFilters="sRGB">
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.15 0 0 0 -0.06" />
            </filter>
          </defs>
          <g className="club-steam">
            <path pathLength="1" d="M188 40 C202 24 172 16 188 -5" />
            <path pathLength="1" d="M210 40 C229 18 190 8 211 -22" />
            <path pathLength="1" d="M232 40 C246 23 217 13 233 -8" />
          </g>
          <circle cx="341" cy="255" r="10" stroke="var(--club-yellow, #ffd600)" />
        </svg>
      </span>
      <span className="club-invitation">Touchez pour découvrir notre menu</span>
    </button>
  );
}
