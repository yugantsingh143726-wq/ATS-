"use client";

import { useEffect, useRef, useState } from "react";
import {
  Minus,
  Plus,
  MessageCircle,
  Pencil,
  Check,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import styles from "./BookingForm.module.css";

const WHATSAPP_NUMBER = "917075200000";

function nightsBetween(a, b) {
  if (!a || !b) return 0;
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

function fmt(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function BookingForm({ stays, defaultStay, embedded = false }) {
  const initialStay = stays.some((s) => s.slug === defaultStay)
    ? defaultStay
    : "";

  const [values, setValues] = useState({
    stay: initialStay,
    checkIn: "",
    checkOut: "",
    guests: 2,
    name: "",
    phone: "",
    notes: "",
  });
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [today, setToday] = useState("");
  const topRef = useRef(null);

  useEffect(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setToday(d.toISOString().slice(0, 10));
  }, []);

  const stay = stays.find((s) => s.slug === values.stay);
  const nights = nightsBetween(values.checkIn, values.checkOut);
  const showStaySelect = !(embedded && initialStay);

  function set(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function changeGuests(delta) {
    const max = stay?.maxGuests ?? 10;
    set("guests", Math.min(max, Math.max(1, values.guests + delta)));
  }

  function scrollTop() {
    requestAnimationFrame(() =>
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  }

  function validateStep1() {
    const e = {};
    if (!stay) e.stay = "Please choose a stay.";
    if (!values.checkIn) e.checkIn = "Choose a check-in date.";
    else if (today && values.checkIn < today)
      e.checkIn = "Check-in cannot be in the past.";
    if (!values.checkOut) e.checkOut = "Choose a check-out date.";
    else if (values.checkIn && nights < 1)
      e.checkOut = "Check-out must be after check-in.";
    return e;
  }

  function validateStep2() {
    const e = {};
    if (values.name.trim().length < 2) e.name = "Please enter your name.";
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10) e.phone = "Enter a valid 10-digit phone number.";
    return e;
  }

  function handleSubmit(ev) {
    ev.preventDefault();

    if (step === 1) {
      const e = validateStep1();
      setErrors(e);
      if (Object.keys(e).length) return;
      setStep(2);
      scrollTop();
      return;
    }

    const e = validateStep2();
    setErrors(e);
    if (Object.keys(e).length) return;
    setDone(true);
    scrollTop();
  }

  // Estimate: dorm per bed, baaki per night
  const perBed = stay?.priceUnit.includes("bed");
  const estimate = stay
    ? stay.priceFrom * nights * (perBed ? values.guests : 1)
    : 0;

  function whatsappLink() {
    const lines = [
      "Hi ATS, I would like to request a booking.",
      "",
      `Stay: ${stay.name}`,
      `Check-in: ${fmt(values.checkIn)}`,
      `Check-out: ${fmt(values.checkOut)} (${nights} ${nights === 1 ? "night" : "nights"})`,
      `Guests: ${values.guests}`,
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
    ];
    if (values.notes.trim()) lines.push(`Notes: ${values.notes.trim()}`);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  const wrap = embedded ? styles.embedded : "";

  if (done && stay) {
    return (
      <div ref={topRef} className={`${styles.summary} ${wrap}`}>
        <span className={styles.tick}>
          <Check size={22} aria-hidden="true" />
        </span>
        <h2 className={styles.summaryTitle}>Almost done.</h2>
        <p className={styles.summaryText}>
          Your request is ready. It reaches us only when you send it on
          WhatsApp, so please tap the button below.
        </p>

        <dl className={styles.rows}>
          <div><dt>Stay</dt><dd>{stay.name}</dd></div>
          <div><dt>Check-in</dt><dd>{fmt(values.checkIn)}</dd></div>
          <div><dt>Check-out</dt><dd>{fmt(values.checkOut)}</dd></div>
          <div>
            <dt>Duration</dt>
            <dd>{nights} {nights === 1 ? "night" : "nights"}</dd>
          </div>
          <div><dt>Guests</dt><dd>{values.guests}</dd></div>
          <div><dt>Name</dt><dd>{values.name.trim()}</dd></div>
          <div><dt>Phone</dt><dd>{values.phone.trim()}</dd></div>
          {values.notes.trim() && (
            <div><dt>Notes</dt><dd>{values.notes.trim()}</dd></div>
          )}
          <div className={styles.total}>
            <dt>Estimated total</dt>
            <dd>₹{estimate.toLocaleString("en-IN")}</dd>
          </div>
        </dl>
        <p className={styles.fine}>
          Estimate is based on the starting price. Final price is confirmed by
          the café.
        </p>

        <div className={styles.summaryActions}>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.submit}
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>
          <button
            type="button"
            className={styles.ghost}
            onClick={() => setDone(false)}
          >
            <Pencil size={16} aria-hidden="true" />
            <span>Edit details</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className={`${styles.form} ${wrap}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <div ref={topRef} className={styles.anchor} />

      <ol className={styles.steps} aria-label="Booking progress">
        <li
          className={styles.stepOn}
          aria-current={step === 1 ? "step" : undefined}
        >
          <span>1</span> Stay &amp; dates
        </li>
        <li
          className={step === 2 ? styles.stepOn : ""}
          aria-current={step === 2 ? "step" : undefined}
        >
          <span>2</span> Your details
        </li>
      </ol>

      {step === 1 && (
        <div key="s1" className={`${styles.card} ${styles.pane}`}>
          <h2 className={styles.cardTitle}>Your stay</h2>

          {showStaySelect && (
            <div className={styles.field}>
              <label htmlFor="stay" className={styles.label}>Stay</label>
              <select
                id="stay"
                className={styles.input}
                value={values.stay}
                aria-invalid={!!errors.stay}
                onChange={(e) => {
                  set("stay", e.target.value);
                  const s = stays.find((x) => x.slug === e.target.value);
                  if (s && values.guests > s.maxGuests)
                    set("guests", s.maxGuests);
                }}
              >
                <option value="">Choose a stay</option>
                {stays.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name}</option>
                ))}
              </select>
              {errors.stay && <p className={styles.error}>{errors.stay}</p>}
            </div>
          )}

          <div className={styles.two}>
            <div className={styles.field}>
              <label htmlFor="checkIn" className={styles.label}>Check-in</label>
              <input
                id="checkIn"
                type="date"
                min={today}
                className={styles.input}
                value={values.checkIn}
                aria-invalid={!!errors.checkIn}
                onChange={(e) => set("checkIn", e.target.value)}
              />
              {errors.checkIn && (
                <p className={styles.error}>{errors.checkIn}</p>
              )}
            </div>
            <div className={styles.field}>
              <label htmlFor="checkOut" className={styles.label}>Check-out</label>
              <input
                id="checkOut"
                type="date"
                min={values.checkIn || today}
                className={styles.input}
                value={values.checkOut}
                aria-invalid={!!errors.checkOut}
                onChange={(e) => set("checkOut", e.target.value)}
              />
              {errors.checkOut && (
                <p className={styles.error}>{errors.checkOut}</p>
              )}
            </div>
          </div>

          <div className={styles.field}>
            <span className={styles.label} id="guests-label">Guests</span>
            <div
              className={styles.stepper}
              role="group"
              aria-labelledby="guests-label"
            >
              <button
                type="button"
                className={styles.stepBtn}
                onClick={() => changeGuests(-1)}
                disabled={values.guests <= 1}
                aria-label="Fewer guests"
              >
                <Minus size={18} />
              </button>
              <span className={styles.count} aria-live="polite">
                {values.guests}
              </span>
              <button
                type="button"
                className={styles.stepBtn}
                onClick={() => changeGuests(1)}
                disabled={values.guests >= (stay?.maxGuests ?? 10)}
                aria-label="More guests"
              >
                <Plus size={18} />
              </button>
            </div>
            {stay && (
              <p className={styles.hint}>
                Up to {stay.maxGuests} guests for this stay.
              </p>
            )}
          </div>

          <aside className={styles.estimate} aria-live="polite">
            {stay && nights > 0 ? (
              <>
                <span>
                  {nights} {nights === 1 ? "night" : "nights"} · {stay.name}
                </span>
                <strong>₹{estimate.toLocaleString("en-IN")}</strong>
              </>
            ) : (
              <span>Choose dates to see an estimate.</span>
            )}
          </aside>
        </div>
      )}

      {step === 2 && (
        <div key="s2" className={`${styles.card} ${styles.pane}`}>
          <h2 className={styles.cardTitle}>Your details</h2>

          <div className={styles.field}>
            <label htmlFor="name" className={styles.label}>Full name</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              className={styles.input}
              value={values.name}
              aria-invalid={!!errors.name}
              onChange={(e) => set("name", e.target.value)}
            />
            {errors.name && <p className={styles.error}>{errors.name}</p>}
          </div>

          <div className={styles.field}>
            <label htmlFor="phone" className={styles.label}>Phone number</label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className={styles.input}
              value={values.phone}
              aria-invalid={!!errors.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
            {errors.phone && <p className={styles.error}>{errors.phone}</p>}
          </div>

          <div className={styles.field}>
            <label htmlFor="notes" className={styles.label}>
              Notes <span className={styles.optional}>(optional)</span>
            </label>
            <textarea
              id="notes"
              rows={3}
              className={styles.input}
              value={values.notes}
              onChange={(e) => set("notes", e.target.value)}
            />
          </div>
        </div>
      )}

      <div className={styles.actions}>
        {step === 2 && (
          <button
            type="button"
            className={styles.ghost}
            onClick={() => {
              setStep(1);
              scrollTop();
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back</span>
          </button>
        )}
        <button type="submit" className={styles.submit}>
          <span>{step === 1 ? "Next" : "Review request"}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}