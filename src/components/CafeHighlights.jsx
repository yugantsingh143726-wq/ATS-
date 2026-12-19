"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Waves, Lamp, DoorOpen } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./CafeHighlights.module.css";

// Nayi photo aane par image: null ki jagah { src, alt } likho.
const highlights = [
  {
    title: "Riverside seating",
    text: "Tables set along the rocks beside the Parvati River.",
    Icon: Waves,
     image: {
      src: "/images/riverside-seating.jpg",
      alt: "Café tables on river stones beside the Parvati River at dusk",
    },
  },
  {
    title: "Lamps & fairy lights",
    text: "Rattan lamps and warm lights that glow as evening settles in.",
    Icon: Lamp,
   image: {
      src: "/images/lamps-lights.jpg",
      alt: "Rattan lamps and fairy lights glowing inside the café",
    },
  },
  {
    title: "The ATS Café & Bar",
    text: "A flower-draped arched entrance, easy to spot and hard to miss.",
    Icon: DoorOpen,
    image: {
      src: "/images/hero-cafe.jpg",
      alt: "Flower-draped arched entrance of ATS Café & Bar",
    },
  },
];

export default function CafeHighlights() {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray("[data-reveal]", root.current);
      gsap.set(items, { opacity: 0, y: 40 });

      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            overwrite: true,
          }),
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className={styles.section}
      aria-labelledby="cafe-highlights-title"
    >
      <div className="container">
        <header className={styles.header} data-reveal>
          <p className={styles.eyebrow}>The Café</p>
          <h2 id="cafe-highlights-title" className={styles.title}>
            Experience <em className={styles.accent}>Kasol</em> Like Never
            Before
          </h2>
          <p className={styles.lead}>
            ATS Café &amp; Bar sits beside the river in Katagla. Come for the
            view, stay for the evening lights.
          </p>
        </header>

        <ul className={styles.grid}>
          {highlights.map(({ title, text, Icon, image }) => (
            <li key={title} className={styles.card} data-reveal>
              <div className={styles.media}>
                {image ? (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 900px) 33vw, 78vw"
                    className={styles.photo}
                  />
                ) : (
                  <div className={styles.placeholder} aria-hidden="true">
                    <Icon size={40} strokeWidth={1.4} />
                  </div>
                )}
              </div>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardText}>{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.footer} data-reveal>
          <Link href="/cafe" className={styles.cta}>
            <span>Discover More</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}