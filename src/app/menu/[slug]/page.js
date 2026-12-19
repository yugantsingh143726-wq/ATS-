import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight, Info } from "lucide-react";
import {
  allItems,
  getItem,
  SHOW_SAMPLE_NOTICE,
} from "../../../data/menu";
import styles from "./item.module.css";

const WHATSAPP_NUMBER = "917075200000";

export function generateStaticParams() {
  return allItems.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) return {};
  return { title: item.name, description: item.desc };
}

export default async function MenuItemPage({ params }) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) notFound();

  const { name, desc, price, veg, tag, image, category, categoryId } = item;

  const related = allItems
    .filter((i) => i.categoryId === categoryId && i.slug !== slug)
    .slice(0, 3);

  const askLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi ATS, I have a question about the ${name}.`
  )}`;

  return (
    <main className={styles.page}>
      <div className="container">
        <Link href="/cafe" className={styles.back}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to menu</span>
        </Link>

        <article className={styles.layout}>
          <div className={styles.media}>
            {image ? (
              <Image
                src={image}
                alt={name}
                fill
                priority
                sizes="(min-width: 900px) 45vw, 100vw"
                className={styles.photo}
              />
            ) : (
              <div className={styles.noPhoto} aria-hidden="true" />
            )}
          </div>

          <div className={styles.info}>
            <p className={styles.eyebrow}>{category}</p>

            <div className={styles.titleRow}>
              {typeof veg === "boolean" && (
                <span
                  className={`${styles.dot} ${veg ? styles.veg : styles.nonveg}`}
                  role="img"
                  aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
                />
              )}
              <h1 className={styles.title}>{name}</h1>
            </div>

            {tag && <span className={styles.tag}>{tag}</span>}

            <p className={styles.price}>₹{price}</p>
            <p className={styles.desc}>{desc}</p>

            {SHOW_SAMPLE_NOTICE && (
              <p className={styles.notice} role="note">
                <Info size={18} aria-hidden="true" />
                <span>
                  Sample item. Price and details are being updated, please
                  confirm with the café.
                </span>
              </p>
            )}

            <a
              href={askLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cta}
            >
              <span>Ask on WhatsApp</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </article>

        {related.length > 0 && (
          <section className={styles.more} aria-labelledby="related-title">
            <h2 id="related-title" className={styles.h2}>
              More from {category}
            </h2>
            <ul className={styles.moreList}>
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/menu/${r.slug}`} className={styles.moreCard}>
                    <span className={styles.moreMedia}>
                      {r.image && (
                        <Image
                          src={r.image}
                          alt=""
                          fill
                          sizes="96px"
                          className={styles.photo}
                        />
                      )}
                    </span>
                    <span className={styles.moreText}>
                      <span className={styles.moreName}>{r.name}</span>
                      <span className={styles.morePrice}>₹{r.price}</span>
                    </span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </main>
  );
}