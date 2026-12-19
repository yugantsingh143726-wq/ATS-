"use client";

import { useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import BookingForm from "./BookingForm";
import styles from "./StayEnquiry.module.css";

export default function BookingModal({
  stay,
  stays,
  label = "Book this stay",
  showArrow = true,
  triggerClassName = "",
}) {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);

  const list = stays ?? (stay ? [stay] : []);
  const titleId = `booking-title-${stay?.slug ?? "general"}`;

  function openModal() {
    setOpen(true);
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    dialogRef.current?.close();
  }

  function handleClose() {
    setOpen(false);
    document.body.style.overflow = "";
  }

  return (
    <>
      <button
        type="button"
        className={`${triggerClassName} ${styles.trigger}`}
        onClick={openModal}
      >
        <span>{label}</span>
        {showArrow && <ArrowRight size={18} aria-hidden="true" />}
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        data-lenis-prevent
      >
        <div className={styles.panel}>
          <div className={styles.head}>
            <div>
              <p className={styles.eyebrow}>Booking request</p>
              <h2 id={titleId} className={styles.title}>
                {stay ? stay.name : "Plan your stay"}
              </h2>
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={closeModal}
              aria-label="Close booking form"
            >
              <X size={20} />
            </button>
          </div>

          {/* Har baar naya form: purana data nahi rehta */}
          {open && (
            <BookingForm
              stays={list}
              defaultStay={stay?.slug}
              embedded
            />
          )}
        </div>
      </dialog>
    </>
  );
}