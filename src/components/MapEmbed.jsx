import { ExternalLink } from "lucide-react";
import styles from "./MapEmbed.module.css";

// Exact pin ke liye: Google Maps > Share > Embed a map > src="..." wala link
// yahan EMBED_URL mein paste kar do.
const EMBED_URL =
  "https://www.google.com/maps?q=ATS+Cafe+and+Stay+Katagla+Kasol&output=embed";

const OPEN_URL =
  "https://www.google.com/maps/search/?api=1&query=ATS+Cafe+and+Stay+Katagla+Kasol";

export default function MapEmbed() {
  return (
    <section className={styles.section} aria-labelledby="map-title">
      <div className="container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>Location</p>
          <h2 id="map-title" className={styles.title}>
            Find us on the map.
          </h2>
          <p className={styles.address}>
            Katagla Village, near Hangover Bridge, Kasol, Himachal Pradesh
            175105
          </p>
        </header>

        <div className={styles.frame}>
          <iframe
            src={EMBED_URL}
            title="Map showing the location of ATS Café and Stay in Katagla, Kasol"
            className={styles.iframe}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <a
          href={OPEN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          <span>Open in Google Maps</span>
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}