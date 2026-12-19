import Image from "next/image";
import Link from "next/link";
import { BedDouble, TreePine, Users, Info, ArrowRight } from "lucide-react";
import { stays, SHOW_SAMPLE_NOTICE } from "../../data/stays";
import styles from "./stays.module.css";
import StayEnquiry from "../../components/StayEnquiry";
export const metadata = {
  title: "Stays",
  description:
    "Stay at ATS in Katagla, Kasol, right beside the riverside café. Enquire by phone for details.",
};

const icons = {
  bed: BedDouble,
  tree: TreePine,
  users: Users,
};

export default function StaysPage() {
  return (
    <main>
      <section className={styles.intro} aria-labelledby="stays-title">
        <div className="container">
          <p className={styles.eyebrow}>Katagla, Kasol</p>
          <h1 id="stays-title" className={styles.title}>
            Stay at ATS.
          </h1>
          <p className={styles.lead}>
            Wake up a few steps from the river, and from the café.
          </p>

          {SHOW_SAMPLE_NOTICE && (
            <p className={styles.notice} role="note">
              <Info size={18} aria-hidden="true" />
              <span>
                Sample content. Stay details are being updated. Please call to
                confirm what&apos;s available.
              </span>
            </p>
          )}
        </div>
      </section>

      <section className={styles.listSection} aria-label="Our stays">
        <div className="container">
          <ul className={styles.list}>
            {stays.map(
              ({ slug, icon, label, name, description, details, image }) => {
                const Icon = icons[icon] ?? BedDouble;
                return (
                  <li key={slug} className={styles.card}>
                    <div className={styles.media}>
                      {image ? (
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          sizes="(min-width: 900px) 50vw, 100vw"
                          className={styles.photo}
                        />
                      ) : (
                        <div className={styles.placeholder} aria-hidden="true">
                          <Icon size={48} strokeWidth={1.3} />
                        </div>
                      )}
                    </div>

                    <div className={styles.body}>
                      <p className={styles.label}>{label}</p>
                      <h2 className={styles.name}>{name}</h2>
                      <p className={styles.desc}>{description}</p>

                      <dl className={styles.details}>
                        {details.map(({ label: l, value }) => (
                          <div key={l} className={styles.detailRow}>
                            <dt>{l}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>

                                         <div className={styles.btnRow}>
                      <Link
                        href={`/stays/${slug}`}
                        className={`${styles.cta} ${styles.ctaGhost}`}
                      >
                        <span>View details</span>
                        <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                      <StayEnquiry stayName={name} triggerClassName={styles.cta} />
                    </div>
                    </div>
                  </li>
                );
              },
            )}
          </ul>
        </div>
      </section>

      <section className={styles.help} aria-labelledby="help-title">
        <div className={`container ${styles.helpInner}`}>
          <h2 id="help-title" className={styles.helpTitle}>
            Not sure which stay suits you?
          </h2>
          <p className={styles.helpText}>
            Call us on 70752 00000 and we&apos;ll help you choose.
          </p>
        </div>
      </section>
    </main>
  );
}
