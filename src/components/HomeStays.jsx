"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stays } from "../data/stays";
import BookingModal from "./BookingModal";
import useReveal from "./useReveal";
import styles from "./HomeSections.module.css";

const options = stays.map(
  ({ slug, name, priceFrom, priceUnit, maxGuests }) => ({
    slug,
    name,
    priceFrom,
    priceUnit,
    maxGuests,
  })
);

export default function HomeStays() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section
      ref={root}
      className={`${styles.section} ${styles.bgStays}`}
      aria-labelledby="home-stays-title"
    >
      <div className="container">
        <header className={styles.header} data-reveal>
          <p className={styles.eyebrow}>Stays</p>
          <h2 id="home-stays-title" className={styles.title}>
            Rest by the <em className={styles.accent}>river.</em>
          </h2>
          <p className={styles.lead}>
            From a quiet room to a private cottage or a simple dorm bed, all
            steps away from the café.
          </p>
        </header>

        <ul className={`${styles.rail} ${styles.cols3}`}>
          {stays.map(({ slug, name, tagline, image, priceFrom }) => (
            <li key={slug} data-reveal>
              <Link href={`/stays/${slug}`} className={styles.photoLink}>
                <span className={styles.media}>
                  {image ? (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 900px) 33vw, 78vw"
                      className={styles.photo}
                    />
                  ) : (
                    <span className={styles.glow} aria-hidden="true" />
                  )}
                </span>
                <span className={styles.cardBody}>
                  <span className={styles.cardLabel}>
                    From ₹{priceFrom.toLocaleString("en-IN")}
                  </span>
                  <span className={styles.cardName}>{name}</span>
                  <span className={styles.cardText}>{tagline}</span>
                  <span className={styles.cardMore}>
                    <span>View details</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.cta} data-reveal>
          <Link href="/stays" className={styles.btn}>
            <span>View All Stays</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <BookingModal
            stays={options}
            label="Request a Booking"
            showArrow={false}
            triggerClassName={styles.btnGhost}
          />
        </div>
      </div>
    </section>
  );
}