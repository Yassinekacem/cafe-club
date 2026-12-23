import Image from "next/image";
import Link from "next/link";
import { categories } from "./menu";
import MenuAction from "./MenuAction";

export default function MenuCategories() {
  return (
    <section id="carte" className="home-section home-categories" aria-labelledby="home-menu-title">
      <div className="club-shell">
        <header className="home-heading" data-reveal>
          <div><p className="home-label">LA CARTE</p>
            <h2 id="home-menu-title">Découvrez <em>notre carte</em></h2></div>
          <p>Du premier café du matin à la dernière pause gourmande, découvrez toutes nos envies à savourer.</p>
        </header>
        <div className="home-category-grid">
          {categories.map((group) => {
            const content = (
              <>
                <span className="home-category-media">
                  <Image src={group.image} alt="" fill sizes="(max-width: 767px) 90vw, 44vw" />
                </span>
                <span className="home-category-text">
                  <strong>{group.name}</strong>
                  <span>{group.description}</span>
                  <span className="home-category-action">Découvrir {group.name.toLowerCase()} <b aria-hidden="true">↗</b></span>
                </span>
              </>
            );

            return (
              <div key={group.slug} data-reveal>
                {group.slug === "boissons" ? (
                  <Link href="/boissons" className="home-category">{content}</Link>
                ) : (
                  <MenuAction category={group.slug} className="home-category">{content}</MenuAction>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
