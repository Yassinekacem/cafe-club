import { statSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

const description = "Du premier café du matin aux rafraîchissements de la journée, trouvez votre prochaine pause plaisir.";

export const metadata: Metadata = { title: "Nos boissons — Café Club", description };

type DrinkFamily = {
  name: string;
  description: string;
  detail: string;
  image?: string;
  tone: "cream" | "blue" | "yellow";
  icon: string;
};

const families: DrinkFamily[] = [
  {
    image: "/images/boissons/cafes.jpg", name: "Cafés classiques", tone: "cream",
    description: "Les essentiels du café.",
    detail: "Des cafés courts et intenses aux tasses plus douces et lactées.",
    icon: "M5 10h13v5a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5zM18 11h2a2.5 2.5 0 0 1 0 5h-2M3 22h18M9 3c-2 2 2 2 0 4m5-4c-2 2 2 2 0 4",
  },
  {
    image: "/images/boissons/cafes-royaux.jpg",
    name: "Cafés royaux", tone: "blue",
    description: "Le café côté gourmand.",
    detail: "Des cafés onctueux aux saveurs généreuses pour une pause dessert.",
    icon: "m4 7 4 3 4-6 4 6 4-3-2 7H6zM6 17h12M4 20h16",
  },
  {
    image: "/images/boissons/boissons-chaudes.jpg",
    name: "Boissons chaudes", tone: "yellow",
    description: "Une pause réconfortante.",
    detail: "Des boissons douces et enveloppantes à savourer bien chaudes.",
    icon: "M5 9h12v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM17 10h2a3 3 0 0 1 0 6h-2m-6 1-2.4-2.4a1.5 1.5 0 0 1 2.4-1.8 1.5 1.5 0 0 1 2.4 1.8L11 17ZM9 3v3m4-3v3",
  },
  {
    image: "/images/boissons/thes.jpg",
    name: "Thés", tone: "yellow",
    description: "Des notes délicates à infuser.",
    detail: "Des infusions aux notes végétales et parfumées, pour prendre le temps.",
    icon: "M5 19c1-6 6-8 12-12M8 15C4 8 12 4 21 3c0 9-3 16-12 13M4 21h16",
  },
  {
    image: "/images/boissons/cafes-glaces.jpg",
    name: "Cafés glacés", tone: "cream",
    description: "Toute la fraîcheur du café.",
    detail: "Le caractère du café servi sur glace, pour les pauses ensoleillées.",
    icon: "M5 8h14l-2 13H7zM4 8h16M13 8l2-5h4m-9 9h4v4h-4z",
  },
  {
    image: "/images/boissons/jus.jpg",
    name: "Jus frais & Cocktails", tone: "blue",
    description: "La fraîcheur des fruits.",
    detail: "Des saveurs fruitées, douces ou acidulées selon vos envies.",
    icon: "M4 9a8 8 0 0 0 16 0ZM7 10a5 5 0 0 0 10 0m-5 0v5m0-5 3 3m-3-3-3 3M13 6c1-3 4-4 7-3-1 2-3 3-7 3Z",
  },
  {
    image: "/images/boissons/mojitos.jpg",
    name: "Mojitos", tone: "yellow",
    description: "Menthe, citron vert et fraîcheur.",
    detail: "Des bulles, de la glace et des notes de menthe pour une pause désaltérante.",
    icon: "M6 9h12l-2 12H8zM12 9l2-6h4m-7 6C6 9 4 6 4 3c4 0 7 2 7 6Zm-1 6 1 1m3 1 1 1",
  },
  {
    image: "/images/boissons/eaux&sodas.png",
    name: "Eaux et sodas", tone: "cream",
    description: "Les classiques pour se désaltérer.",
    detail: "Des eaux et des boissons pétillantes pour accompagner votre pause.",
    icon: "M8 3h4m-3 0v4l-2 3v9a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-9l-2-3V3M7 12h6m-6 5h6m5-10h.01M21 4h.01M19 12h.01",
  },
];

const extras = [
  { name: "Arôme", price: 1 },
  { name: "Chantilly", price: 2 },
  { name: "Nestlé", price: 1 },
];

function DrinkMedia({ image, icon, tone }: Pick<DrinkFamily, "image" | "icon" | "tone">) {
  const available = image && statSync(join(process.cwd(), "public", image), { throwIfNoEntry: false })?.isFile();

  return (
    <span className="drinks-media" aria-hidden="true" data-tone={tone}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" className="w-[23%] max-w-20">
        <path d={icon} />
      </svg>
      {image && available && (
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 105rem) 29rem, (min-width: 64rem) 28vw, (min-width: 40rem) 44vw, calc(100vw - 32px)"
        />
      )}
    </span>
  );
}

export default function DrinksPage() {
  return (
    <main lang="fr" className="drinks-page font-sans">
      <Script id="drinks-interactions">{`
        (() => {
          const imageSelector = ".drinks-media > img";
          const updateImage = (image) => {
            if (image instanceof HTMLImageElement && image.matches(imageSelector)) {
              image.toggleAttribute("data-drink-ready", image.complete && image.naturalWidth > 0);
            }
          };
          const handleImage = (event) => updateImage(event.target);
          document.addEventListener("load", handleImage, true);
          document.addEventListener("error", handleImage, true);
          document.querySelectorAll(imageSelector).forEach(updateImage);

          document.addEventListener("click", (event) => {
            if (!(event.target instanceof Element)) return;
            const trigger = event.target.closest(".drinks-card[aria-controls]");
            const dialog = trigger && document.getElementById(trigger.getAttribute("aria-controls"));
            if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
          });
        })();
      `}</Script>
      <style>{`
        .drinks-page { background: #fffcf4; color: var(--club-navy); }
        .drinks-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding-block: calc(var(--club-header) + .85rem) clamp(2rem, 5.5vw, 5rem);
          border-bottom: 4px solid var(--club-yellow);
          background: radial-gradient(ellipse at 78% 65%, var(--club-blue), var(--club-navy) 80%);
          color: white;
        }
        .drinks-hero-art {
          position: absolute;
          z-index: -1;
          right: clamp(-5rem, 2vw, 4rem);
          bottom: -27%;
          width: clamp(16rem, 42vw, 41rem);
          color: var(--club-yellow);
          opacity: .26;
          pointer-events: none;
        }
        .drinks-label {
          display: flex;
          align-items: center;
          gap: .65rem;
          color: var(--club-yellow);
          font-size: .72rem;
          font-weight: 750;
          letter-spacing: .16em;
        }
        .drinks-label::before { content: ""; width: 1.5rem; height: 2px; background: currentColor; }
        .drinks-title {
          margin-block: .4rem .8rem;
          font-size: clamp(2.65rem, 7.6vw, 7rem);
          line-height: .96;
          font-weight: 850;
          letter-spacing: -.065em;
        }
        .drinks-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: clamp(1rem, 2.1vw, 1.8rem);
        }
        .drinks-content { width: calc(100% - 32px); }
        .drinks-card {
          position: relative;
          display: flex;
          width: 100%;
          aspect-ratio: 6 / 5;
          align-items: end;
          justify-content: space-between;
          gap: .75rem;
          overflow: hidden;
          isolation: isolate;
          border-radius: .75rem;
          padding: clamp(1rem, 2vw, 1.65rem);
          background: var(--club-navy);
          color: white;
          cursor: pointer;
          text-align: left;
        }
        .drinks-card::after {
          position: absolute;
          inset: 0;
          z-index: -1;
          content: "";
          background: linear-gradient(to bottom, transparent 48%, rgb(2 13 34 / 56%) 75%, rgb(2 13 34 / 84%));
        }
        .drinks-media {
          position: absolute;
          inset: 0;
          z-index: -2;
          display: grid;
          place-items: center;
          background: radial-gradient(ellipse at 45% 26%, var(--club-blue), var(--club-navy) 78%);
          color: var(--club-yellow);
        }
        .drinks-media[data-tone="blue"] { background: var(--club-blue); color: #fff; }
        .drinks-media[data-tone="yellow"] { background: radial-gradient(ellipse at 48% 26%, #2050ab, var(--club-navy) 78%); }
        .drinks-media::before {
          position: absolute;
          content: "";
          top: 38%;
          left: 50%;
          translate: -50% -50%;
          width: 54%;
          aspect-ratio: 1;
          border-radius: 50%;
          border: 1px solid currentColor;
          opacity: .19;
        }
        .drinks-media > svg { position: relative; translate: 0 -42%; }
        .drinks-media > img { object-fit: cover; visibility: hidden; }
        .drinks-media > img[data-drink-ready] { visibility: visible; }
        .drinks-media:has(> img[data-drink-ready]) > svg { visibility: hidden; }
        .drinks-media:has(> img[data-drink-ready])::before { content: none; }
        .drinks-card-title {
          display: block;
          font-size: clamp(1.45rem, 3.4vw, 2.5rem);
          font-weight: 820;
          line-height: 1.14;
          letter-spacing: -.035em;
        }
        .drinks-arrow {
          display: grid;
          place-items: center;
          flex: none;
          width: clamp(2.75rem, 4vw, 3.25rem);
          aspect-ratio: 1;
          border-radius: 50%;
          background: var(--club-yellow);
          color: var(--club-navy);
        }
        .drinks-dialog {
          position: fixed;
          inset: 0;
          width: min(29rem, 100% - 32px);
          margin: auto;
          padding: clamp(1.4rem, 5vw, 2rem);
          border-radius: .85rem;
          background: white;
          color: var(--club-navy);
        }
        .drinks-dialog::backdrop { background: rgb(3 36 84 / 70%); }
        .drinks-page .drinks-light-focus:focus-visible { outline-color: var(--club-blue); }
        @media (min-width: 40rem) {
          .drinks-content { width: min(var(--club-width), 100% - 2 * var(--club-gutter)); }
          .drinks-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (min-width: 64rem) {
          .drinks-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 39.99rem) {
          .drinks-hero-art { opacity: .15; }
        }
        @media (prefers-reduced-motion: no-preference) {
          @keyframes drinks-enter {
            from { opacity: 0; transform: translateY(.65rem); }
          }
          .drinks-grid > li { animation: drinks-enter .48s var(--club-ease) backwards; }
          @container style(--club-play: paused) {
            .drinks-grid > li { animation-play-state: paused; }
          }
          .drinks-card, .drinks-arrow svg { transition: transform .24s var(--club-ease); }
          .drinks-card:active { transform: scale(.99); }
          @media (hover: hover) {
            .drinks-card:hover .drinks-arrow svg { transform: translateX(3px); }
          }
        }
      `}</style>

      <section className="drinks-hero" aria-labelledby="drinks-title">
        <svg aria-hidden="true" className="drinks-hero-art" viewBox="0 0 340 270" fill="none" stroke="currentColor">
          <circle cx="175" cy="135" r="114" />
          <circle cx="175" cy="135" r="128" strokeDasharray="2 6" />
          <g strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M105 108h125v45a46 46 0 0 1-46 46h-33a46 46 0 0 1-46-46zM230 120h16a24 24 0 0 1 0 48h-18M89 212h158M145 92c-20-17 16-21 2-41m31 41c-20-17 16-21 2-41" />
            <path d="M45 143c-10 10-9 24-2 28s18-1 24-11 6-21 0-25-16 1-22 8Zm-2 28c-3-11 18-14 24-36M285 56c-11 8-13 20-7 25s17 1 24-7 8-18 3-22-15 0-20 4Zm-7 25c0-11 19-10 27-29" />
          </g>
        </svg>
        <div className="club-shell">
          <nav aria-label="Fil d’Ariane" className="mb-5 sm:mb-7">
            <ol className="flex items-center gap-2 text-sm text-white/80">
              <li><Link href="/" className="rounded-sm underline-offset-4 hover:underline">Accueil</Link></li>
              <li aria-hidden="true" className="text-(--club-yellow)">/</li>
              <li aria-current="page">Nos boissons</li>
            </ol>
          </nav>
          <p className="drinks-label">NOTRE CARTE</p>
          <h1 id="drinks-title" className="drinks-title">Nos <span className="text-(--club-yellow)">boissons</span></h1>
          <p className="max-w-[38ch] text-pretty text-[clamp(.95rem,1.6vw,1.25rem)] leading-relaxed text-white/90">{description}</p>
        </div>
      </section>

      <div className="club-shell drinks-content py-6 sm:py-10 lg:py-14">
        <Link href="/" className="club-button club-primary drinks-light-focus mb-4 hover:ring-1 hover:ring-(--club-navy)/20 sm:mb-5">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-[1.1em]">
            <path d="M20 12H4m7-7-7 7 7 7" />
          </svg>
          Retour à l’accueil
        </Link>
        <ul aria-label="Familles de boissons" className="drinks-grid">
          {families.map((family, index) => {
            const dialogId = `drinks-family-${index}`;

            return (
              <li key={family.name} style={{ animationDelay: `${index * 40}ms` }}>
                <button type="button" className="drinks-card drinks-light-focus" aria-haspopup="dialog" aria-controls={dialogId}>
                  <DrinkMedia image={family.image} icon={family.icon} tone={family.tone} />
                  <span className="grid gap-1.5">
                    <span className="drinks-card-title">{family.name}</span>
                    <span className="text-sm leading-snug text-white/95 lg:text-base">{family.description}</span>
                  </span>
                  <span className="drinks-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                      <path d="M4 12h16m-6-6 6 6-6 6" />
                    </svg>
                  </span>
                </button>
                <dialog id={dialogId} className="drinks-dialog" aria-labelledby={`${dialogId}-title`}>
                  <h2 id={`${dialogId}-title`} className="text-2xl leading-tight font-extrabold tracking-tight">{family.name}</h2>
                  <p className="mt-2.5 leading-relaxed">{family.detail}</p>
                  <form method="dialog" className="mt-5">
                    <button className="club-button club-primary drinks-light-focus cursor-pointer">Fermer</button>
                  </form>
                </dialog>
              </li>
            );
          })}
        </ul>

        <section aria-labelledby="drinks-extras" className="mt-7 grid gap-3 rounded-xl border-l-4 border-(--club-yellow) bg-(--club-navy) p-4 text-white sm:mt-10 sm:p-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-8">
          <h2 id="drinks-extras" className="text-[clamp(1.35rem,3.2vw,2.5rem)] leading-none font-extrabold tracking-tight">Suppléments</h2>
          <dl className="grid gap-x-4 sm:grid-cols-3 xl:gap-x-8">
            {extras.map(({ name, price }) => (
              <div key={name} className="flex justify-between gap-2 border-t border-white/25 py-2 text-sm sm:py-2.5">
                <dt>{name}</dt>
                <dd className="font-bold whitespace-nowrap text-(--club-yellow)">{price} DT</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
