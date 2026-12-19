import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import ContactForm from "../../components/ContactForm";
import MapEmbed from "../../components/MapEmbed";
import styles from "./contact.module.css";

export const metadata = {
  title: "Contact",
  description:
    "Contact ATS Café & Stay in Katagla, Kasol. Call or send an enquiry about the café or a stay.",
};

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=ATS+Cafe+and+Stay+Katagla+Kasol";
const INSTAGRAM_URL = "https://www.instagram.com/allterrainstay/";

export default function ContactPage() {
  return (
    <main>
      <section className={styles.intro} aria-labelledby="contact-title">
        <div className="container">
          <p className={styles.eyebrow}>Katagla, Kasol</p>
          <h1 id="contact-title" className={styles.title}>
            Get in touch.
          </h1>
          <p className={styles.lead}>
            Ask about the café or a stay. For the quickest answer, give us a
            call.
          </p>
        </div>
      </section>

      <section className={styles.body} aria-label="Contact options">
        <div className={`container ${styles.layout}`}>
          <div className={styles.formCard}>
            <h2 className={styles.cardTitle}>Send an enquiry</h2>
            <ContactForm />
          </div>

          <aside className={styles.aside} aria-labelledby="direct-title">
            <h2 id="direct-title" className={styles.asideTitle}>
              Prefer to talk?
            </h2>
            <p className={styles.asideText}>
              Call us directly, or find us on the map.
            </p>

            <a href="tel:+917075200000" className={styles.primary}>
              <Phone size={18} aria-hidden="true" />
              <span>Call 70752 00000</span>
            </a>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              <MapPin size={18} aria-hidden="true" />
              <span>Get Directions</span>
            </a>

            <address className={styles.address}>
              Katagla Village, near Hangover Bridge, Kasol, Himachal Pradesh
              175105
            </address>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.insta}
            >
              <span>@allterrainstay on Instagram</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>

      <MapEmbed />
    </main>
  );
}