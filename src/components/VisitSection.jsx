import Link from "next/link";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import styles from "./VisitSection.module.css";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=ATS+Cafe+and+Stay+Katagla+Kasol";
const INSTAGRAM_URL = "https://www.instagram.com/allterrainstay/";

export default function VisitSection() {
  return (
    <section className={styles.section} aria-labelledby="visit-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Visit the Café</p>
          <h2 id="visit-title" className={styles.title}>
            Find us by the river.
          </h2>
          <p className={styles.lead}>
            ATS sits in Katagla village, on the Parvati riverside just outside
            Kasol.
          </p>

          <div className={styles.actions}>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primary}
            >
              <MapPin size={18} aria-hidden="true" />
              <span>Get Directions</span>
            </a>
            <a href="tel:+917075200000" className={styles.secondary}>
              <Phone size={18} aria-hidden="true" />
              <span>Call 70752 00000</span>
            </a>
          </div>
        </div>

        <dl className={styles.details}>
          <div className={styles.row}>
            <dt>
              <MapPin size={18} aria-hidden="true" />
              <span>Address</span>
            </dt>
            <dd>
              Katagla Village, near Hangover Bridge, Kasol, Himachal Pradesh
              175105
            </dd>
          </div>

          <div className={styles.row}>
            <dt>
              <Clock size={18} aria-hidden="true" />
              <span>Opening hours</span>
            </dt>
            <dd className={styles.muted}>To be confirmed</dd>
          </div>

          <div className={styles.row}>
            <dt>
              <Phone size={18} aria-hidden="true" />
              <span>Phone</span>
            </dt>
            <dd>
              <a href="tel:+917075200000" className={styles.link}>
                70752 00000
              </a>
            </dd>
          </div>

          <div className={styles.row}>
            <dt>
              <ArrowUpRight size={18} aria-hidden="true" />
              <span>Instagram</span>
            </dt>
            <dd>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                @allterrainstay
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}