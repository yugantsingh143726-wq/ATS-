"use client";
import Link from "next/link";
import { useState } from "react";
import { Info, ChevronRight } from "lucide-react";
import { categories, SHOW_SAMPLE_NOTICE, slugify } from "../data/menu";
import styles from "./MenuSection.module.css";
import Image from "next/image";
export default function MenuSection() {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((c) => c.id === active);

  return (
    <section className={styles.section} aria-labelledby="menu-title">
      <div className="container">
        <header className={styles.header}>
          <p className={styles.eyebrow}>The Menu</p>
          <h2 id="menu-title" className={styles.title}>
            Sip, bite, <em className={styles.accent}>repeat.</em>
          </h2>

          {SHOW_SAMPLE_NOTICE && (
            <p className={styles.notice} role="note">
              <Info size={18} aria-hidden="true" />
              <span>
                Sample menu. Items and prices are being updated, please confirm
                with the café.
              </span>
            </p>
          )}
        </header>

        <div className={styles.tabs} role="tablist" aria-label="Menu categories">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active === id}
              aria-controls="menu-panel"
              className={`${styles.tab} ${active === id ? styles.tabActive : ""}`}
              onClick={() => setActive(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <ul
          key={active}
          id="menu-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className={styles.list}
        >
                 {current.items.map(({ name, desc, price, veg, tag, image }, i) => (
            <li key={name} className={styles.item} style={{ "--i": i }}>
              <Link href={`/menu/${slugify(name)}`} className={styles.itemLink}>
                {image && (
                  <div className={styles.thumb}>
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="104px"
                      className={styles.thumbImg}
                    />
                  </div>
                )}

                <div className={styles.itemMain}>
                  <div className={styles.itemTop}>
                    {typeof veg === "boolean" && (
                      <span
                        className={`${styles.dot} ${veg ? styles.veg : styles.nonveg}`}
                        role="img"
                        aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
                      />
                    )}
                    <h3 className={styles.name}>{name}</h3>
                    {tag && <span className={styles.tag}>{tag}</span>}
                    <span className={styles.leader} aria-hidden="true" />
                    <span className={styles.price}>₹{price}</span>
                  </div>
                  <p className={styles.desc}>{desc}</p>
                </div>

                <ChevronRight
                  size={18}
                  className={styles.chev}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>

        <p className={styles.note}>
          Prices are in Indian rupees. Alcohol is served to guests aged 21 and
          above only.
        </p>
      </div>
    </section>
  );
}