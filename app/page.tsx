import type { Metadata } from "next";
import Facade from "@/components/Facade";
import MenuCategories from "@/components/home/MenuCategories";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CafeExperience from "@/components/home/CafeExperience";
import CafeClubEffect from "@/components/home/CafeClubEffect";
import Location from "@/components/home/Location";
import HomeReveal from "@/components/home/HomeReveal";
import "@/components/home/home.css";
import facade from "@/public/facade.webp";

export const metadata: Metadata = {
  title: "Café Club — Coffee Shop",
  description: "Bienvenue chez Café Club. Un café, des rencontres et des moments à partager.",
};

const beans = [
  "left-[2%] top-[18%] w-[4%] -rotate-12",
  "left-[45%] top-[44%] w-[4.5%] rotate-12 max-[64rem]:hidden",
  "right-[5%] top-[29%] w-[6%] rotate-75",
  "left-[38%] bottom-[6%] w-[3.5%] rotate-45 max-[56rem]:hidden",
];

export default function Home() {
  return (
    <main lang="fr" className="bg-white font-sans">
      <style>{`
        .club-hero {
          background: radial-gradient(ellipse 85% 105% at 75% 52%, var(--club-blue) 12%, var(--club-navy) 92%);
        }
        .club-stage {
          --stage-top: calc(var(--club-header) - 1rem);
          --front-width: clamp(16rem, (100svh - var(--stage-top)) * ${facade.width} / ${facade.height}, 46rem);
          padding-top: var(--stage-top);
          padding-right: clamp(0rem, 10vw - 7rem, 3rem);
          grid-template-columns: minmax(0, max-content) min(47%, var(--front-width));
          column-gap: clamp(1.75rem, 22vw - 12.5rem, 10rem);
          justify-content: center;
        }
        .club-intro {
          align-items: flex-start;
          padding-block: clamp(2rem, 5svh, 4rem) clamp(5rem, 14svh, 10rem);
        }
        .club-title {
          font-size: clamp(5rem, min(9.5vw, 15.3svh), 11rem);
          line-height: .91;
          font-weight: 900;
          letter-spacing: -.032em;
          margin: .26em 0 .17em -.04em;
        }
        .club-front::before {
          content: "";
          position: absolute;
          pointer-events: none;
          inset: 0 -45% -16%;
          z-index: -1;
          background: radial-gradient(ellipse closest-side, rgb(61 137 255 / 40%), rgb(48 115 247 / 18%) 58%, transparent);
        }
        .club-front img {
          filter: drop-shadow(-.65rem .85rem 1.1rem rgb(0 13 51 / 28%));
        }
        @media (min-aspect-ratio: 5/3) {
          .club-title { font-size: clamp(4.75rem, 14.9svh, 11rem); }
        }
        @media (min-width: 56rem) and (height < 43rem) {
          .club-intro { padding-block: 1.5rem 4.25rem; }
          .club-welcome { font-size: clamp(1.125rem, 3.3svh, 1.375rem); }
          .club-title { font-size: clamp(3.5rem, 13.5svh, 5.75rem); }
          .club-tagline { font-size: .875rem; }
          .club-actions { margin-top: 1rem; }
          .club-description { font-size: 1rem; margin-top: .75rem; }
          .club-wave { height: 4rem; }
        }
        @media (width < 64rem) {
          .club-stage { grid-template-columns: minmax(0, max-content) min(45%, var(--front-width)); }
          .club-actions .club-button { padding-inline: 1.1em; gap: .45em; }
        }
        @media (width < 56rem), (orientation: portrait) {
          .club-hero {
            background: radial-gradient(ellipse 100% 80% at 50% 75%, var(--club-blue), var(--club-navy));
          }
          .club-stage {
            grid-template-columns: minmax(0, 1fr);
            padding: var(--club-header) 0 0;
          }
          .club-intro {
            align-items: center;
            text-align: center;
            padding-block: clamp(.5rem, 1.5svh, 1rem) 1.25rem;
          }
          .club-intro p span { display: none; }
          .club-title { font-size: clamp(4rem, 20vw, 6rem); margin-inline: 0; }
          .club-description { margin-top: .875rem; }
          .club-actions { margin-top: 1.25rem; justify-content: center; }
          .club-front { max-width: clamp(26rem, 37.5svh, 34rem); }
          .club-bean { min-width: 2.5rem; }
          .club-front img { filter: drop-shadow(-.35rem .5rem .7rem rgb(0 13 51 / 24%)); }
        }
        @media (width < 30rem) {
          .club-actions { width: min(100%, 16rem); }
          .club-actions .club-button { width: 100%; }
        }
        @keyframes club-enter {
          from { opacity: 0; transform: translateY(14px); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .club-reveal {
            animation-name: club-enter;
            animation-duration: .75s;
            animation-timing-function: var(--club-ease);
            animation-fill-mode: backwards;
          }
        }
      `}</style>
      <section
        id="accueil"
        aria-labelledby="club-title"
        className="club-hero relative isolate overflow-hidden text-white"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <svg width="0" height="0">
            <defs>
              <g id="club-bean" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M19 72C1 57 15 24 40 12c23-11 43-1 42 20C81 60 40 90 19 72Z" />
                <path d="M19 72c2-18 16-25 31-31 13-6 22-15 24-27M22 74c8-16 18-20 33-28 12-6 20-17 21-30" />
              </g>
            </defs>
          </svg>
          {beans.map((placement, index) => (
            <svg
              key={placement}
              viewBox="0 0 96 88"
              className={`club-bean absolute opacity-[.06] ${placement}`}
              style={{ animationDelay: `${index * -2.4}s`, animationDuration: `${8 + index * 2}s` }}
            >
              <use href="#club-bean" />
            </svg>
          ))}
          <svg
            viewBox="0 0 1000 160"
            preserveAspectRatio="none"
            className="club-wave absolute bottom-0 left-0 h-[clamp(5rem,12svh,10rem)] w-full text-(--club-yellow)"
          >
            <path d="M0 32C146 14 206 162 416 143S684 92 880 160H0Z" fill="currentColor" />
            <path d="M0 14C132 0 203 147 392 138S644 80 846 152" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="club-shell club-stage grid min-h-svh items-center">
          <div className="club-intro flex flex-col">
            <p className="club-welcome club-reveal flex items-center gap-3 text-[clamp(1.125rem,1.65vw,1.75rem)] leading-tight font-medium tracking-[-.015em]">
              <span aria-hidden="true" className="h-0.5 w-[1.8em] bg-(--club-yellow)" />
              Bienvenue chez
            </p>
            <h1 id="club-title" className="club-title club-reveal [animation-delay:70ms]">
              CAFÉ <span className="block text-(--club-yellow)">CLUB.</span>
            </h1>
            <p lang="en" className="club-tagline club-reveal flex items-center gap-[.8em] text-[clamp(.875rem,1.32vw,1.375rem)] font-semibold tracking-[.38em] [animation-delay:140ms]">
              COFFEE SHOP
              <span aria-hidden="true" className="h-[1.5px] w-[2.5em] bg-(--club-yellow)" />
            </p>
            <p className="club-description club-reveal mt-[clamp(1rem,2.6svh,1.75rem)] max-w-[20em] text-[clamp(1rem,1.42vw,1.5rem)] leading-[1.6] text-balance text-white/90 [animation-delay:210ms]">
              Un café, des rencontres et des moments à partager.
            </p>
            <div className="club-actions club-reveal mt-[clamp(1.25rem,3.5svh,3rem)] flex flex-wrap gap-3 [animation-delay:280ms] lg:gap-4">
              <a href="#carte" className="club-button club-primary group">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[1.3em]">
                  <path d="M3 8h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm14 1h2a3 3 0 0 1 0 6h-2M6 2v2m4-2v2m4-2v2M2 22h16" />
                </svg>
                Découvrir notre menu
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-[1.2em] motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
                  <path d="M4 12h16m-7-7 7 7-7 7" />
                </svg>
              </a>
              <a href="#retrouvez-nous" className="club-button club-secondary">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[1.3em]">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.8" />
                </svg>
                Nous retrouver
              </a>
            </div>
          </div>

          <Facade />
        </div>
      </section>
      <MenuCategories />
      <FeaturedProducts />
      <CafeExperience />
      <CafeClubEffect />
      <Location />
      <HomeReveal />
    </main>
  );
}
