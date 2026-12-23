import Image from "next/image";
import { products } from "./menu";
import MenuAction from "./MenuAction";
import ProductRail from "./ProductRail";

export default function FeaturedProducts() {
  return (
    <section id="incontournables" className="home-section home-featured" aria-labelledby="home-featured-title">
      <svg className="home-bean-print" viewBox="0 0 96 88" aria-hidden="true"><use href="#club-bean" /></svg>
      <div className="club-shell">
        <header className="home-heading" data-reveal>
          <div><p className="home-label">À SAVOURER</p>
            <h2 id="home-featured-title">Nos <em>incontournables</em></h2></div>
          <p>Des saveurs qui donnent envie de revenir.</p>
        </header>
        <ProductRail>
          {products.map((item) => (
            <li key={item.slug} className="home-product" data-reveal>
              <Image src={`/home/${item.slug}.webp`} width={1200} height={900} sizes="(max-width: 640px) 76vw, (max-width: 1023px) 40vw, 22vw" alt={`Illustration : ${item.name}`} />
              <div className="home-product-meta"><span>{item.category}</span><strong>{item.price} DT</strong></div>
              <h3>{item.name}</h3>
            </li>
          ))}
        </ProductRail>
        <MenuAction className="club-button club-primary home-full-menu">Voir toute la carte <span aria-hidden="true">↗</span></MenuAction>
      </div>
    </section>
  );
}
