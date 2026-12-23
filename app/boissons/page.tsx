import type { Metadata } from "next";
import MenuSection, { type MenuFamily } from "@/components/MenuSection";

const description = "Du premier café du matin aux rafraîchissements de la journée, trouvez votre prochaine pause plaisir.";

export const metadata: Metadata = { title: "Nos boissons — Café Club", description };

const families: MenuFamily[] = [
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

export default function DrinksPage() {
  return (
    <MenuSection
      section="boissons"
      description={description}
      families={families}
      footer={(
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
      )}
    />
  );
}
