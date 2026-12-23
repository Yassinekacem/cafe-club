import Image from "next/image";
import facade from "@/public/facade.webp";

const moments = [
  ["Le plaisir du café", "M3 8h15v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Zm15 1h2a2 2 0 0 1 0 4h-2M6 3v2m5-2v2m5-2v2M3 22h17"],
  ["Des pauses gourmandes", "M4 13h16l-2 8H6Zm-1 0h18l-3-5H6Zm7-5V5a2 2 0 0 1 4 0"],
  ["Des moments de partage", "M12 20 4.9 13A4.5 4.5 0 0 1 11.3 6.6l.7.7.7-.7a4.5 4.5 0 0 1 6.4 6.4Z"],
] as const;

export default function CafeExperience() {
  return (
    <section id="a-propos" className="home-section home-experience" aria-labelledby="experience-title">
      <div className="club-shell home-split">
        <figure className="home-experience-photo" data-reveal>
          <Image src={facade} alt="Façade du Café Club, avec son enseigne bleue et son store jaune rayé" sizes="(max-width: 767px) 75vw, 38vw" />
        </figure>
        <div className="home-experience-copy" data-reveal>
          <p className="home-label">NOTRE UNIVERS</p>
          <h2 id="experience-title">Bien plus <em>qu’un café.</em></h2>
          <p>Chez CAFÉ CLUB, chaque pause est une occasion de se retrouver, de savourer un bon café et de partager des moments qui comptent.</p>
          <p>Que ce soit pour commencer votre journée, retrouver vos amis ou profiter d’une pause gourmande, découvrez un espace où convivialité et plaisir se rencontrent.</p>
          <ul className="home-moments">
            {moments.map(([name, path]) => (
              <li key={name}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
                {name}
              </li>
            ))}
          </ul>
          <p className="home-signature">Un café, des rencontres, des souvenirs.</p>
        </div>
      </div>
    </section>
  );
}
