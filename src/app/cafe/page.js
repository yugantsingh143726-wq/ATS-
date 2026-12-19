import Image from "next/image";
import MenuSection from "../../components/MenuSection";
import VisitSection from "../../components/VisitSection";
import styles from "./cafe.module.css";

export const metadata = {
  title: "Café",
  description:
    "ATS Café & Bar, a riverside café in Katagla village, Kasol, beside the Parvati River.",
};

const setting = [
  {
    number: "01",
    title: "By the river",
    text: "Tables sit on the stony bank right above the Parvati, with lamp posts lighting the way as the day fades.",
    image: {
      src: "/images/riverside-seating.jpg",
      alt: "Café tables on river stones beside the Parvati River at dusk",
      position: "50% 50%",
    },
  },
  {
    number: "02",
    title: "Lamps and warm light",
    text: "Hanging rattan lamps and a thatch-and-bamboo roof give the café its glow once the sun goes down.",
    image: {
      src: "/images/lamps-lights.jpg",
      alt: "Rattan lamps and fairy lights glowing inside the café",
      position: "50% 50%",
    },
  },
  {
    number: "03",
    title: "The entrance",
    text: "A white arched doorway wrapped in flowers and lanterns, with a welcome board for ATS Café & Bar.",
    image: {
      src: "/images/hero-cafe.jpg",
      alt: "Flower-draped arched entrance of ATS Café & Bar",
      position: "62% 50%",
    },
  },
];

export default function CafePage() {
  return (
    <main>
      <section className={styles.intro} aria-labelledby="cafe-title">
        <Image
          src="/images/hero-cafe.jpg"
          alt="Flower-draped arched entrance of ATS Café & Bar with warm lamps glowing inside"
          fill
          priority
          sizes="100vw"
          className={styles.introPhoto}
        />
        <div className={styles.introShade} aria-hidden="true" />
        <div className={`container ${styles.introInner}`}>
          <p className={styles.eyebrow}>Katagla, Kasol</p>
          <h1 id="cafe-title" className={styles.title}>
            ATS Café &amp; Bar.
          </h1>
          <p className={styles.lead}>
            A riverside café in Katagla village, beside the Parvati River.
          </p>
        </div>
      </section>

      <section className={styles.setting} aria-labelledby="setting-title">
        <div className="container">
          <header className={styles.sectionHeader}>
            <p className={styles.labelAccent}>The Setting</p>
            <h2 id="setting-title">
              Made for slow afternoons and glowing evenings.
            </h2>
          </header>

          <ol className={styles.tiles}>
            {setting.map(({ number, title, text, image }) => (
              <li key={number} className={styles.tile}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 900px) 33vw, 100vw"
                  className={styles.tilePhoto}
                  style={{ objectPosition: image.position }}
                />
                <div className={styles.tileShade} aria-hidden="true" />
                <span className={styles.tileNum} aria-hidden="true">
                  {number}
                </span>
                <div className={styles.tileBody}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

          <MenuSection />

      <VisitSection />
    </main>
  );
}