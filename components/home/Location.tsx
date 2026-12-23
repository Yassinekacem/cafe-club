const placeId = "ChIJZdHlJ5WZAhMRI7acpHwgzm4";
const directions = `https://www.google.com/maps/dir/?api=1&destination=Caf%C3%A9+Club&destination_place_id=${placeId}`;
const listing = `https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Club&query_place_id=${placeId}`;
const mapsKey = process.env.GOOGLE_MAPS_EMBED_KEY;

export default function Location() {
  return (
    <section id="retrouvez-nous" className="home-section home-location" aria-labelledby="location-title">
      <div className="club-shell home-split">
        <div className="home-location-copy" data-reveal>
          <p className="home-label">VENEZ NOUS RENDRE VISITE</p>
          <h2 id="location-title">Retrouvez-<em>nous</em></h2>
          <p>Votre prochaine pause café vous attend.</p>
          <a className="club-button club-primary" href={directions}>Obtenir l’itinéraire <span aria-hidden="true">↗</span></a>
        </div>
        <div className="home-map" data-reveal>
          {mapsKey ? (
            <iframe
              title="Localisation du Café Club sur Google Maps"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              src={`https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(mapsKey)}&q=place_id:${placeId}&language=fr`}
            />
          ) : (
            <a className="home-map-link" href={listing}>
              <span className="home-map-pin" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20.5 10c0 6-8.5 11-8.5 11S3.5 16 3.5 10a8.5 8.5 0 1 1 17 0Z" /><circle cx="12" cy="10" r="2.7" /></svg>
              </span>
              <span>Ouvrir la fiche Google Maps <b aria-hidden="true">↗</b></span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
