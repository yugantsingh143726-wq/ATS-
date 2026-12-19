"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, BedDouble, Coffee, Waves, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HeroSection.module.css";
const tiles = [
  { href: "/stays", label: "Stays", Icon: BedDouble },
  { href: "/cafe", label: "Café", Icon: Coffee },
  { href: "/cafe", label: "Riverside", Icon: Waves },
  { href: "/explore", label: "Explore", Icon: MapPin },
];
export default function HeroSection({ image }) {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      // Text intro: ek ke baad ek upar aata hai
      gsap.from("[data-hero]", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
      });

      if (image) {
        // Photo: halka zoom-out intro
        gsap.fromTo(
          "[data-hero-photo]",
          { scale: 1.2 },
          { scale: 1.1, duration: 1.8, ease: "power2.out" }
        );

        // Scroll par halka parallax
        gsap.to("[data-hero-photo]", {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [image]);

  return (
    <section
      ref={root}
      className={styles.hero}
      aria-labelledby="hero-title"
    >
      {image ? (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className={styles.photo}
            data-hero-photo
          />
          <div className={styles.shade} aria-hidden="true" />
        </>
      ) : (
        <div className={styles.glow} aria-hidden="true" />
      )}

           <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow} data-hero>
          Stay · Café · Explore
        </p>

        <h1 id="hero-title" className={styles.title} data-hero>
          All Terrain Stay <em className={styles.accent}>Kasol</em>
        </h1>

        <p className={styles.lead} data-hero>
          A riverside café and stay in Katagla, Parvati Valley, Himachal
          Pradesh.
        </p>

        <div className={styles.actions} data-hero>
          <Link href="/cafe" className={styles.primary}>
            <span>Explore the Experience</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            href="https://www.instagram.com/allterrainstay/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.watch}
          >
            <span className={styles.play}>
              <Play size={16} fill="currentColor" aria-hidden="true" />
            </span>
            <span>Watch Vibe</span>
          </a>
        </div>

        <ul className={styles.tiles} data-hero>
          {tiles.map(({ href, label, Icon }) => (
            <li key={label}>
              <Link href={href} className={styles.tile}>
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}