"use client";

import { useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import ContactForm from "./ContactForm";
import styles from "./StayEnquiry.module.css";

export default function StayEnquiry({ stayName, triggerClassName = "" }) {
  const dialogRef = useRef(null);
  const [open, setOpen] = useState(false);

  function openModal() {
    setOpen(true);
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    dialogRef.current?.close();
  }

  // Esc, X button ya backdrop: teeno ke baad yahi chalta hai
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
        <MessageCircle size={18} aria-hidden="true" />
        <span>Enquire Now</span>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={`enquiry-title-${stayName}`}
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        data-lenis-prevent
      >
        <div className={styles.panel}>
          <div className={styles.head}>
            <div>
              <p className={styles.eyebrow}>Stay enquiry</p>
              <h2 id={`enquiry-title-${stayName}`} className={styles.title}>
                {stayName}
              </h2>
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={closeModal}
              aria-label="Close enquiry form"
            >
              <X size={20} />
            </button>
          </div>

          {/* Har baar naya form: purana data aur error nahi rehta */}
          {open && (
            <ContactForm
              defaultType="Stay at ATS"
              defaultMessage={`I'd like to enquire about the ${stayName}.`}
            />
          )}
        </div>
      </dialog>
    </>
  );
}