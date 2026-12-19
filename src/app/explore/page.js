import {
  Landmark,
  ShoppingBag,
  Footprints,
  Mountain,
  MapPin,
  Info,
  Coffee,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { places, SHOW_SAMPLE_NOTICE } from "../../data/explore";
import styles from "./explore.module.css";

export const metadata = {
  title: "Explore",
  description:
    "Places to see around ATS in Katagla, Kasol: Kasol Market, Chalal, the Rasol trek, Manikaran and more.",
};

const icons = {
  landmark: Landmark,
  shopping: ShoppingBag,
  walk: Footprints,
  mountain: Mountain,
  map: MapPin,
};

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=ATS+Cafe+and+Stay+Katagla+Kasol";

export default function ExplorePage() {
  return (
    <main>
      <section className={styles.intro} aria-labelledby="explore-title">
        <div className="container">
          <p className={styles.eyebrow}>Parvati Valley</p>
          <h1 id="explore-title" className={styles.title}>
            Around ATS.
          </h1>
          <p className={styles.lead}>
            Katagla is a good base for the valley. Here are a few places worth
            adding to your day.
          </p>

          {SHOW_SAMPLE_NOTICE && (
            <p className={styles.notice} role="note">
              <Info size={18} aria-hidden="true" />
              <span>
                Sample content. Walking times and routes are being added. Ask
                us on arrival for current guidance.
              </span>
            </p>
          )}
        </div>
      </section>

      <section className={styles.listSection} aria-label="Nearby places">
        <div className="container">
          <ul className={styles.grid}>
                       {places.map(({ slug, icon, name, tag, text, image }) => {
              const Icon = icons[icon] ?? MapPin;
              return (
                <li key={slug} className={styles.card}>
                  <div className={styles.cardMedia}>
                    {image ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 900px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className={styles.cardPhoto}
                      />
                    ) : (
                      <div className={styles.cardGlow} aria-hidden="true" />
                    )}
                    <div className={styles.cardShade} aria-hidden="true" />
                    <span className={styles.badge} aria-hidden="true">
                      <Icon size={20} strokeWidth={1.6} />
                    </span>
                  </div>
                  <div className={styles.cardBody}>
                    <p className={styles.tag}>{tag}</p>
                    <h2 className={styles.name}>
                      <Link
                        href={`/explore/${slug}`}
                        className={styles.nameLink}
                      >
                        {name}
                      </Link>
                    </h2>
                    <p className={styles.text}>{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={styles.getting} aria-labelledby="getting-title">
        <div className={`container ${styles.gettingInner}`}>
          <div className={styles.gettingText}>
            <p className={styles.gettingEyebrow}>Getting here</p>
            <h2 id="getting-title" className={styles.gettingTitle}>
              Start your day at the café.
            </h2>
            <p className={styles.gettingLead}>
              ATS is in Katagla village, near Hangover Bridge. Open the map to
              plan your route.
            </p>
          </div>

          <div className={styles.actions}>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <MapPin size={18} aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <Link href="/cafe" className={styles.secondary}>
              <Coffee size={18} aria-hidden="true" />
              <span>See the Café</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}