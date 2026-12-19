import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import styles from "./Footer.module.css";
import SocialLinks from "./SocialLinks";
import { HANDLE } from "../data/social";
const links = [
  { href: "/", label: "Home" },
  { href: "/cafe", label: "Café" },
  { href: "/stays", label: "Stays" },
  { href: "/explore", label: "Explore" },
  { href: "/contact", label: "Contact" },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=ATS+Cafe+and+Stay+Katagla+Kasol";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.cta}>
          <div className={styles.ctaText}>
            <p className={styles.eyebrow}>Katagla · Kasol</p>
            <h2 className={styles.ctaTitle}>
              Your evening by the river{" "}
              <em className={styles.accent}>awaits.</em>
            </h2>
          </div>
          <div className={styles.ctaActions}>
            <Link href="/contact" className={styles.btnPrimary}>
              <span>Plan Your Visit</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="tel:+917075200000" className={styles.btnGhost}>
              <Phone size={18} aria-hidden="true" />
              <span>Call Us</span>
            </a>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link
              href="/"
              className={styles.logoLink}
              aria-label="ATS — All Terrain Stay, home"
            >
              <Image
                               src="/images/ats-emblem.svg"
                alt=""
                width={56}
                height={56}
                className={styles.logo}
              />
              <span className={styles.name}>All Terrain Stay</span>
            </Link>
            <p className={styles.tagline}>
              A riverside café and stay in Katagla, Parvati Valley.
            </p>
                        <p className={styles.handle}>{HANDLE}</p>
            <SocialLinks className={styles.socials} />
          </div>

          <nav aria-label="Footer" className={styles.col}>
            <h3 className={styles.heading}>Explore</h3>
            <ul className={styles.list}>
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={styles.link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h3 className={styles.heading}>Visit</h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.iconWrap}>
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Katagla Village, near Hangover Bridge, Kasol, Himachal
                  Pradesh 175105
                </a>
              </li>
              <li className={styles.contactItem}>
                <span className={styles.iconWrap}>
                  <Phone size={18} aria-hidden="true" />
                </span>
                <a href="tel:+917075200000" className={styles.link}>
                  70752 00000
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p className={styles.mark} aria-hidden="true">
        All Terrain Stay
      </p>

      <div className={`container ${styles.bottom}`}>
        <p>© {year} ATS — All Terrain Stay. Katagla, Kasol.</p>
      </div>
    </footer>
  );
}