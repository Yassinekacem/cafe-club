import type { Metadata } from "next";
import MenuSection, { type MenuFamily } from "@/components/MenuSection";
import { products } from "@/components/home/menu";

const description = "Des crêpes aux desserts glacés, découvrez les gourmandises qui accompagnent vos pauses au Café Club.";

export const metadata: Metadata = { title: "Nos gourmandises — Café Club", description };

const families = [
  {
    name: "Crêpes sucrées", image: "/images/gourmandises/gourmandise.avif", tone: "cream",
    description: "Fines et généreusement garnies.",
    detail: "Des crêpes légères à savourer avec votre garniture préférée.",
    productCategories: ["Crêpes", "Crêpes sucrées", "Crêpes salées"],
    icon: "M3 19 19 5c2 3 2 8 0 14H3Zm0 0 10-4m2-6 3 4m-8 2 2 2",
  },
    {
    name: "Crêpes salées", image: "/images/gourmandises/crepe.jpeg", tone: "cream",
    description: "Fines et généreusement garnies.",
    detail: "Des crêpes légères à savourer avec votre garniture préférée.",
    productCategories: ["Crêpes", "Crêpes sucrées", "Crêpes salées"],
    icon: "M3 19 19 5c2 3 2 8 0 14H3Zm0 0 10-4m2-6 3 4m-8 2 2 2",
  }, 
    {
    name: "Pâtisseries", image: "/images/gourmandises/patisseries.png", tone: "yellow",
    description: "Un plaisir à savourer.",
    detail: "Une pause sucrée à accompagner d’un café ou d’un thé.",
    icon: "M4 12 15 6l5 6v7H4v-7Zm0 0h16M4 16h16m-8-8c-1-2 0-4 2-5",
  }, 
    {
    name: "Pancakes", image: "/images/gourmandises/pancakes.webp", tone: "yellow",
    description: "Une pile de douceur.",
    detail: "Des pancakes moelleux servis en pile, à partager ou à garder pour soi.",
    icon: "M21 9c0 2-4 3.5-9 3.5S3 11 3 9s4-3.5 9-3.5 9 1.5 9 3.5Zm-18 0v7c0 2 4 3.5 9 3.5s9-1.5 9-3.5V9M3 12.5c0 2 4 3.5 9 3.5s9-1.5 9-3.5m-11-4 2-1 2 1-2 1-2-1Z",
  },
  {
    name: "Omelette", image: "/images/gourmandises/omelette.jpg", tone: "blue",
    description: "Dorées et croustillantes.",
    detail: "Des gaufres à la texture croustillante, idéales pour une pause gourmande.",
    icon: "M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 0v16m6-16v16M4 9h16M4 15h16",
  },


  {
    name: "Divers", image: "/images/gourmandises/divers.png", tone: "cream",
    description: "Dorées et délicatement feuilletées.",
    detail: "Savourez nos glaces onctueuses, salades de fruits fraîches, jwajem gourmands et délicieux liégeois.",
    icon: "M3 15c1-5 4-8 9-8s8 3 9 8l-3 3-4-3h-4l-4 3-3-3Zm5-7 2 7m6-7-2 7M6 11l2 5m10-5-2 5",
  },
] satisfies (MenuFamily & { productCategories?: string[] })[];

export default function GourmandisesPage() {
  return (
    <MenuSection
      section="gourmandises"
      description={description}
      families={families.map((family) => ({
        ...family,
        products: products.filter((product) => (
          product.group === "gourmandises" &&
          (family.productCategories ?? [family.name]).includes(product.category)
        )),
      }))}
    />
  );
}
