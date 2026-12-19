import BookingForm from "../../components/BookingForm";
import { stays } from "../../data/stays";
import styles from "./book.module.css";

export const metadata = {
  title: "Book a Stay",
  description:
    "Send a booking request for a stay at ATS, All Terrain Stay, in Katagla, Kasol.",
};

export default async function BookPage({ searchParams }) {
  const { stay } = await searchParams;

  const options = stays.map(
    ({ slug, name, priceFrom, priceUnit, maxGuests }) => ({
      slug,
      name,
      priceFrom,
      priceUnit,
      maxGuests,
    })
  );

  return (
    <main>
      <section className={styles.intro} aria-labelledby="book-title">
        <div className="container">
          <p className={styles.eyebrow}>Booking request</p>
          <h1 id="book-title" className={styles.title}>
            Plan your <em className={styles.accent}>stay.</em>
          </h1>
          <p className={styles.lead}>
            Fill in your dates and details. No payment needed now, we will
            confirm availability with you.
          </p>
        </div>
      </section>

      <section className={styles.body}>
        <div className="container">
          <BookingForm stays={options} defaultStay={stay} />
        </div>
      </section>
    </main>
  );
}