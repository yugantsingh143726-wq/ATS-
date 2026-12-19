import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import { stays, getStay, SHOW_SAMPLE_NOTICE } from "../../../data/stays";
import styles from "./stay.module.css";
import BookingModal from "../../../components/BookingModal";
const WHATSAPP_NUMBER = "917075200000";

export function generateStaticParams() {
  return stays.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const stay = getStay(slug);
  if (!stay) return {};
  return { title: stay.name, description: stay.description };
}

export default async function StayPage({ params }) {
  const { slug } = await params;
  const stay = getStay(slug);
  if (!stay) notFound();

  const { name, label, tagline, description, details, amenities, image } = stay;
  const others = stays.filter((s) => s.slug !== slug);
  const askLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi ATS, I have a question about the ${name}.`
  )}`;

  return (
    <main>
      <section className={styles.hero} aria-labelledby="stay-title">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className={styles.heroPhoto}
          />
        )}
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <Link href="/stays" className={styles.back}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>All stays</span>
          </Link>
          <p className={styles.eyebrow}>{label}</p>
          <h1 id="stay-title" className={styles.title}>
            {name}
          </h1>
          <p className={styles.lead}>{tagline}</p>
        </div>
      </section>

      <section className={styles.body}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.main}>
            {SHOW_SAMPLE_NOTICE && (
              <p className={styles.notice} role="note">
                <Info size={18} aria-hidden="true" />
                <span>
                  Sample content. Prices and details are being updated, please
                  confirm before booking.
                </span>
              </p>
            )}

            <div className={styles.block}>
              <h2 className={styles.h2}>About this stay</h2>
              <p className={styles.text}>{description}</p>
            </div>

            <dl className={styles.facts}>
              {details.map(({ label: l, value }) => (
                <div key={l} className={styles.fact}>
                  <dt>{l}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className={styles.block}>
              <h2 className={styles.h2}>What&apos;s included</h2>
              <ul className={styles.amenities}>
                {amenities.map((a) => (
                  <li key={a}>
                    <Check size={18} aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            {stay.gallery.length > 0 && (
              <div className={styles.block}>
                <h2 className={styles.h2}>Gallery</h2>
                <ul className={styles.gallery}>
                  {stay.gallery.map(({ src, alt }) => (
                    <li key={src} className={styles.galleryItem}>
                      <Image
                        src={src}
                        alt={alt}
                        fill
                        sizes="(min-width: 900px) 30vw, 50vw"
                        className={styles.galleryPhoto}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className={styles.book} aria-label="Book this stay">
            <p className={styles.from}>From</p>
            <p className={styles.price}>
              ₹{stay.priceFrom.toLocaleString("en-IN")}
              <span> {stay.priceUnit}</span>
            </p>
                        <BookingModal
              stay={{
                slug,
                name,
                priceFrom: stay.priceFrom,
                priceUnit: stay.priceUnit,
                maxGuests: stay.maxGuests,
              }}
              triggerClassName={styles.primary}
            />
            <a
              href={askLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              <span>Ask on WhatsApp</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className={styles.fine}>
              No payment needed now. Send a booking request and we will confirm
              availability.
            </p>
          </aside>
        </div>
      </section>

      <section className={styles.more} aria-labelledby="more-title">
        <div className="container">
          <h2 id="more-title" className={styles.h2}>
            Other stays
          </h2>
          <ul className={styles.moreGrid}>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/stays/${o.slug}`} className={styles.moreCard}>
                  <span className={styles.moreMedia}>
                    {o.image && (
                      <Image
                        src={o.image.src}
                        alt=""
                        fill
                        sizes="(min-width: 900px) 25vw, 40vw"
                        className={styles.galleryPhoto}
                      />
                    )}
                  </span>
                  <span className={styles.moreText}>
                    <span className={styles.moreName}>{o.name}</span>
                    <span className={styles.moreTag}>{o.tagline}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}