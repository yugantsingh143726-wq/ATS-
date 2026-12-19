"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import SocialLinks from "./SocialLinks";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import DesktopNav from "./DesktopNav";
import styles from "./Header.module.css";

const menu = [
  { href: "/", label: "Home" },
  { href: "/cafe", label: "Café" },
  { href: "/stays", label: "Stays" },
  { href: "/explore", label: "Explore" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu khula ho to page scroll band
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const classes = [
    styles.header,
    isHome ? styles.overlay : "",
    scrolled || open ? styles.scrolled : "",
  ].join(" ");

  return (
    <>
      <header className={classes}>
        <div className={`container ${styles.inner}`}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="ATS — All Terrain Stay, home"
            onClick={() => setOpen(false)}
          >
            <Image
                           src="/images/ats-emblem.svg"
              alt=""
              width={44}
              height={44}
              className={styles.logo}
              priority
            />
            <span className={styles.brandText}>
              <span className={styles.brandName}>All Terrain Stay</span>
              <span className={styles.brandPlace}>Katagla · Kasol</span>
            </span>
          </Link>

          <DesktopNav />

          <Link href="/contact" className={styles.cta}>
            <span>Plan Your Visit</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className={styles.burger}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`${styles.sheet} ${open ? styles.sheetOpen : ""}`}
        aria-hidden={!open}
      >
        <ul className={styles.sheetList}>
          {menu.map(({ href, label }, i) => (
            <li key={href}>
              <Link
                href={href}
                className={styles.sheetLink}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
              >
                <span className={styles.sheetNum}>0{i + 1}</span>
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className={styles.sheetCta}
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          <span>Plan Your Visit</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
                <SocialLinks />
      </div>
    </>
  );
}