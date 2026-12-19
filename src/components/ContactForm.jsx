"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import styles from "./ContactForm.module.css";

// WhatsAppButton.jsx mein jo number hai, wahi yahan hona chahiye.
const WHATSAPP_NUMBER = "917075200000";

const enquiryTypes = ["Visit the café", "Stay at ATS", "Something else"];

const emptyValues = {
  name: "",
  phone: "",
  type: "",
  date: "",
  guests: "",
  message: "",
};

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = "Please enter a valid phone number, at least 10 digits.";
  }

  if (!values.type) {
    errors.type = "Please choose what your enquiry is about.";
  }

  if (values.guests !== "") {
    const n = Number(values.guests);
    if (!Number.isInteger(n) || n < 1 || n > 50) {
      errors.guests = "Please enter a number between 1 and 50.";
    }
  }

  return errors;
}

function formatDate(value) {
  const d = new Date(`${value}T00:00:00`);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function buildWhatsAppLink(values) {
  const lines = [
    "Hi ATS, I'd like to make an enquiry.",
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `About: ${values.type}`,
  ];

  if (values.date) lines.push(`Preferred date: ${formatDate(values.date)}`);
  if (values.guests) lines.push(`Guests: ${values.guests}`);
  if (values.message.trim()) lines.push(`Message: ${values.message.trim()}`);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export default function ContactForm({ defaultType = "", defaultMessage = "" }) {
  const [values, setValues] = useState({
    ...emptyValues,
    type: defaultType,
    message: defaultMessage,
  });
  const [errors, setErrors] = useState({});
  const [waLink, setWaLink] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setWaLink("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      document.getElementById(firstKey)?.focus();
      return;
    }

    const link = buildWhatsAppLink(values);
    setWaLink(link);
    // User ke click ke turant baad khola ja raha hai, isliye popup block nahi hota.
    window.open(link, "_blank", "noopener,noreferrer");
  }

  // Har field ke liye common attributes
  function field(name) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      "aria-invalid": errors[name] ? "true" : undefined,
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
    };
  }

  function ErrorText({ name }) {
    return errors[name] ? (
      <p id={`${name}-error`} className={styles.error}>
        {errors[name]}
      </p>
    ) : null;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.group}>
        <label htmlFor="name" className={styles.label}>
          Your name
        </label>
        <input
          type="text"
          autoComplete="name"
          className={styles.input}
          {...field("name")}
        />
        <ErrorText name="name" />
      </div>

      <div className={styles.group}>
        <label htmlFor="phone" className={styles.label}>
          Phone or WhatsApp
        </label>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91"
          className={styles.input}
          {...field("phone")}
        />
        <ErrorText name="phone" />
      </div>

      <div className={styles.group}>
        <label htmlFor="type" className={styles.label}>
          Enquiry about
        </label>
        <select className={styles.input} {...field("type")}>
          <option value="">Choose one</option>
          {enquiryTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <ErrorText name="type" />
      </div>

      <div className={styles.row}>
        <div className={styles.group}>
          <label htmlFor="date" className={styles.label}>
            Preferred date <span className={styles.optional}>(optional)</span>
          </label>
          <input type="date" className={styles.input} {...field("date")} />
        </div>

        <div className={styles.group}>
          <label htmlFor="guests" className={styles.label}>
            Guests <span className={styles.optional}>(optional)</span>
          </label>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            max="50"
            className={styles.input}
            {...field("guests")}
          />
          <ErrorText name="guests" />
        </div>
      </div>

      <div className={styles.group}>
        <label htmlFor="message" className={styles.label}>
          Message <span className={styles.optional}>(optional)</span>
        </label>
        <textarea rows={4} className={styles.input} {...field("message")} />
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.submit}>
          <MessageCircle size={18} aria-hidden="true" />
          <span>Send on WhatsApp</span>
        </button>
        <p className={styles.hint}>
          This opens WhatsApp with your details filled in. Press Send there to
          finish.
        </p>
      </div>

      {waLink && (
        <p className={styles.status} role="status">
          Opening WhatsApp with your details. Please press Send there to
          complete your enquiry.{" "}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.statusLink}
          >
            WhatsApp didn&apos;t open? Tap here.
          </a>
        </p>
      )}
    </form>
  );
}