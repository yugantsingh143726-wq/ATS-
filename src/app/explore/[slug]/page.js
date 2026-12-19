import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronRight,
  Coffee,
  Footprints,
  Info,
  Landmark,
  MapPin,
  Mountain,
  ShoppingBag,
} from "lucide-react";
import { places, getPlace, SHOW_SAMPLE_NOTICE } from "../../../data/explore";
import styles from "./place.module.css";

const WHATSAPP_NUMBER = "917075200000";

const icons = {
  landmark: Landmark,
  shopping: ShoppingBag,
  walk: Footprints,
  mountain: Mountain,
  map: MapPin,
};

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) return {};
  return { title: place.name, description: place.intro };
}

export default async function PlacePage({ params }) {
  const { slug } = await params;
  const place = getPlace(slug);
  if (!place) notFound();

  const { name, tag, icon, intro, bestFor, goodToKnow, image } = place;
  const Icon = icons[icon] ?? MapPin;
  const others = places.filter((p) => p.slug !== slug);

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${name} Kasol Himachal Pradesh`
  )}`;
  const askLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi ATS, I would like to know how to visit ${name}.`
  )}`;

  return (
    <main>
      <section className={styles.hero} aria-labelledby="place-title">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className={styles.heroPhoto}
          />
        ) : (
          <div className={styles.glow} aria-hidden="true" />
        )}
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <Link href="/explore" className={styles.back}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>All places</span>
          </Link>
          <span className={styles.iconWrap} aria-hidden="true">
            <Icon size={26} strokeWidth={1.6} />
          </span>
          <p className={styles.eyebrow}>{tag}</p>
          <h1 id="place-title" className={styles.title}>
            {name}
          </h1>
        </div>
      </section>

      <section className={styles.body}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.main}>
            {SHOW_SAMPLE_NOTICE && (
              <p className={styles.notice} role="note">
                <Info size={18} aria-hidden="true" />
                <span>
                  Sample content. Timings and routes are being added. Ask us on
                  arrival for current guidance.
                </span>
              </p>
            )}

            <div className={styles.block}>
              <h2 className={styles.h2}>About this place</h2>
              <p className={styles.text}>{intro}</p>
            </div>

            <div className={styles.fact}>
              <p className={styles.factLabel}>Best for</p>
              <p className={styles.factValue}>{bestFor}</p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.h2}>Good to know</h2>
              <ul className={styles.tips}>
                {goodToKnow.map((t) => (
                  <li key={t}>
                    <Check size={18} aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className={styles.side} aria-label="Plan your visit">
            <p className={styles.sideEyebrow}>Plan it</p>
            <p className={styles.sideTitle}>Start from ATS.</p>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <MapPin size={18} aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <a
              href={askLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              <span>Ask on WhatsApp</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <Link href="/cafe" className={styles.link}>
              <Coffee size={16} aria-hidden="true" />
              <span>Begin with a coffee at the café</span>
            </Link>
          </aside>
        </div>
      </section>

      <section className={styles.more} aria-labelledby="more-title">
        <div className="container">
          <h2 id="more-title" className={styles.h2}>
            More to explore
          </h2>
          <ul className={styles.moreGrid}>
                       {others.map((o) => {
              const OIcon = icons[o.icon] ?? MapPin;
              return (
                <li key={o.slug}>
                  <Link href={`/explore/${o.slug}`} className={styles.moreCard}>
                    <span className={styles.moreMedia}>
                      {o.image ? (
                        <Image
                          src={o.image.src}
                          alt=""
                          fill
                          sizes="(min-width: 900px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className={styles.morePhoto}
                        />
                      ) : (
                        <span className={styles.moreGlow} aria-hidden="true" />
                      )}
                      <span className={styles.moreShade} aria-hidden="true" />
                      <span className={styles.moreIcon} aria-hidden="true">
                        <OIcon size={18} strokeWidth={1.6} />
                      </span>
                    </span>
                    <span className={styles.moreBody}>
                      <span className={styles.moreText}>
                        <span className={styles.moreTag}>{o.tag}</span>
                        <span className={styles.moreName}>{o.name}</span>
                      </span>
                      <ChevronRight size={18} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}