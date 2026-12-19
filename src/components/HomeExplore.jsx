"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { places } from "../data/explore";
import useReveal from "./useReveal";
import styles from "./HomeSections.module.css";

export default function HomeExplore() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section
      ref={root}
      className={`${styles.section} ${styles.bgExplore}`}
      aria-labelledby="home-explore-title"
    >
      <div className="container">
        <header className={styles.header} data-reveal>
          <p className={styles.eyebrow}>Explore</p>
          <h2 id="home-explore-title" className={styles.title}>
            Discover the <em className={styles.accent}>valley.</em>
          </h2>
          <p className={styles.lead}>
            Katagla is a good base for the Parvati Valley. Start your day at
            the café and head out from here.
          </p>
        </header>

                <ul className={`${styles.rail} ${styles.cols3}`}>
          {places.slice(0, 3).map(({ slug, name, tag, text, image }) => (
            <li key={slug} data-reveal>
              <Link href={`/explore/${slug}`} className={styles.photoLink}>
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
                  <span className={styles.cardLabel}>{tag}</span>
                  <span className={styles.cardName}>{name}</span>
                  <span className={styles.cardText}>{text}</span>
                  <span className={styles.cardMore}>
                    <span>Explore</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.cta} data-reveal>
          <Link href="/explore" className={styles.btn}>
            <span>Explore All Places</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}