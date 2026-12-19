"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { allItems } from "../data/menu";
import useReveal from "./useReveal";
import styles from "./HomeSections.module.css";

const picks = allItems.filter((i) => i.tag === "Bestseller").slice(0, 4);

export default function HomeMenu() {
  const root = useRef(null);
  useReveal(root);

  return (
    <section
      ref={root}
      className={`${styles.section} ${styles.bgMenu}`}
      aria-labelledby="home-menu-title"
    >
      <div className="container">
        <header className={styles.header} data-reveal>
          <p className={styles.eyebrow}>From the menu</p>
          <h2 id="home-menu-title" className={styles.title}>
            Crowd <em className={styles.accent}>favourites.</em>
          </h2>
          <p className={styles.lead}>
            Coffee, comfort food and cool drinks, the things our guests order
            again and again.
          </p>
        </header>

        <ul className={`${styles.rail} ${styles.railSm} ${styles.cols4}`}>
          {picks.map(({ slug, name, price, image, category }) => (
            <li key={slug} data-reveal>
              <Link href={`/menu/${slug}`} className={styles.menuCard}>
                <span className={styles.menuMedia}>
                  {image ? (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 900px) 25vw, 62vw"
                      className={styles.photo}
                      style={{ zIndex: 0 }}
                    />
                  ) : (
                    <span className={styles.glow} aria-hidden="true" />
                  )}
                </span>
                <span className={styles.menuBody}>
                  <span className={styles.menuCat}>{category}</span>
                  <span className={styles.menuName}>{name}</span>
                  <span className={styles.menuPrice}>₹{price}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.cta} data-reveal>
          <Link href="/cafe" className={styles.btn}>
            <span>View Full Menu</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}