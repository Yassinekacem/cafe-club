"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export default function ProductRail({ children }: { children: ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);
  const id = useId();
  const [position, setPosition] = useState({ fraction: 0, visible: 1 });

  useEffect(() => {
    const list = rail.current;
    if (!list) return;
    function update() {
      if (!list || !list.scrollWidth) return;
      const visible = list.clientWidth / list.scrollWidth;
      const fraction = Math.max(0, Math.min(1, list.scrollLeft / Math.max(1, list.scrollWidth - list.clientWidth)));
      setPosition({ visible, fraction });
    }
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  function step(direction: number) {
    const list = rail.current;
    if (!list || list.children.length < 2) return;
    const stride = list.children[1].getBoundingClientRect().left - list.children[0].getBoundingClientRect().left;
    list.scrollBy({ left: direction * stride, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <>
      <ul ref={rail} id={id} className="home-rail" aria-label="Spécialités du Café Club" tabIndex={0}>{children}</ul>
      {position.visible < .999 && <div className="home-rail-controls">
        <span className="home-track" aria-hidden="true"><i style={{ width: `${position.visible * 100}%`, left: `${position.fraction * (1 - position.visible) * 100}%` }} /></span>
        <button type="button" aria-controls={id} disabled={position.fraction < .003} aria-label="Produit précédent" onClick={() => step(-1)}>←</button>
        <button type="button" aria-controls={id} disabled={position.fraction > .997} aria-label="Produit suivant" onClick={() => step(1)}>→</button>
      </div>}
    </>
  );
}
