export const products = [
  { slug: "royal-pistache", name: "Royal Café Pistache", category: "Cafés royaux", price: 8, group: "boissons" },
  { slug: "pancakes-nutella", name: "Pancakes Nutella", category: "Pancakes", price: 11, group: "gourmandises" },
  { slug: "mojito-bleu", name: "Mojito Bleu", category: "Mojitos", price: 8, group: "boissons" },
  { slug: "crepe-pistache", name: "Crêpe Pistache", category: "Crêpes sucrées", price: 11, group: "gourmandises" },
] as const;

export const categories = [
  {
    slug: "boissons", name: "Nos boissons", image: "/home/boissons.jpg",
    description: "Cafés royaux, jus frais & mojitos",
    families: ["Cafés classiques et royaux", "Chocolats", "Thés", "Cafés glacés", "Cocktails", "Jus frais", "Mojitos", "Eaux et sodas"],
  },
  {
    slug: "gourmandises", name: "Nos gourmandises", image: "/home/gourmandise.avif",
    description: "Crêpes, pancakes & desserts",
    families: ["Pâtisseries", "Crêpes sucrées", "Crêpes salées", "Pancakes", "Omelettes", "Glaces et desserts"],
  },
] as const;

export type Category = typeof categories[number]["slug"];

