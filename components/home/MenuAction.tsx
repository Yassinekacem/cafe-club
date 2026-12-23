"use client";

import { useId, useRef, type ReactNode } from "react";
import { categories, products, type Category } from "./menu";

export default function MenuAction({ category, className, children }: {
  category?: Category;
  className: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const groups = categories.filter((group) => !category || group.slug === category);
  return (
    <>
      <button type="button" className={className} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {children}
      </button>
      <dialog ref={dialog} className="home-menu-dialog" aria-labelledby={title}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="home-menu-sheet">
          <form method="dialog"><button aria-label="Fermer la carte">×</button></form>
          <p className="home-label">LA CARTE</p>
          <h2 id={title}>{category ? groups[0].name : "Notre carte"}</h2>
          {groups.map((group) => (
            <div className="home-menu-group" key={group.slug}>
              {!category && <h3>{group.name}</h3>}
              <p>{group.families.join(" · ")}</p>
              <ul>{products.filter((item) => item.group === group.slug).map((item) => (
                <li key={item.slug}><span>{item.name}</span><strong>{item.price} DT</strong></li>
              ))}</ul>
            </div>
          ))}
        </div>
      </dialog>
    </>
  );
}
