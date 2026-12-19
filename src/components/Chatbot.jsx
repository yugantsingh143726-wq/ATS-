"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Send, X } from "lucide-react";
import { getReply, WELCOME, START_CHIPS } from "../lib/chatbot";
import styles from "./Chatbot.module.css";

function BotLink({ link, onNavigate }) {
  const { href, label } = link;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={styles.pill} onClick={onNavigate}>
        {label}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={styles.pill}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      <span>{label}</span>
      {external && <ArrowUpRight size={14} aria-hidden="true" />}
    </a>
  );
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 0, role: "bot", ...WELCOME },
  ]);
  const [chips, setChips] = useState(START_CHIPS);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const nextId = useRef(1);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // Mobile pe chat khuli ho to page scroll band; desktop pe input focus
  useEffect(() => {
    if (!open) return;
    const mobile = window.matchMedia("(max-width: 899px)").matches;
    if (mobile) document.body.style.overflow = "hidden";
    else inputRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Naya message aane par neeche scroll
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  async function send(text) {
    const value = text.trim();
    if (!value || typing) return;

    setMessages((m) => [
      ...m,
      { id: nextId.current++, role: "user", text: value },
    ]);
    setInput("");
    setChips([]);
    setTyping(true);

    let result;
    try {
      const [r] = await Promise.all([
        getReply(value),
        new Promise((res) => setTimeout(res, 600)),
      ]);
      result = r;
    } catch {
      result = {
        text: "Sorry, something went wrong. Please try again or message us on WhatsApp.",
        links: [],
        chips: START_CHIPS,
      };
    }

    setMessages((m) => [
      ...m,
      {
        id: nextId.current++,
        role: "bot",
        text: result.text,
        links: result.links ?? [],
      },
    ]);
    setChips(result.chips ?? []);
    setTyping(false);
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    send(input);
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          className={styles.launcher}
          onClick={() => setOpen(true)}
          aria-label="Open ATS assistant chat"
        >
          <Image
            src="/chatbot.png"
            alt=""
            width={44}
            height={44}
            className={styles.launcherImage}
            priority
          />
          <span className={styles.launcherText}>Ask ATS</span>
        </button>
      )}

      {open && (
        <>
          <div
            className={styles.backdrop}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div
            className={styles.panel}
            role="dialog"
            aria-label="ATS assistant chat"
            data-lenis-prevent
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
          >
            <header className={styles.head}>
              <Image
                src="/images/ats-emblem.svg"
                alt=""
                width={40}
                height={40}
                className={styles.avatar}
              />
              <div className={styles.headText}>
                <p className={styles.headTitle}>ATS Assistant</p>
                <p className={styles.headSub}>
                  <span className={styles.dot} aria-hidden="true" />
                  Automated replies
                </p>
              </div>
              <button
                type="button"
                className={styles.close}
                onClick={() => setOpen(false)}
                aria-label="Close chat"
              >
                <X size={20} />
              </button>
            </header>

            <div
              ref={listRef}
              className={styles.messages}
              role="log"
              aria-live="polite"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`${styles.row} ${m.role === "user" ? styles.rowUser : ""}`}
                >
                  <div
                    className={`${styles.bubble} ${m.role === "user" ? styles.user : styles.bot}`}
                  >
                    <p className={styles.text}>{m.text}</p>
                    {m.links?.length > 0 && (
                      <div className={styles.links}>
                        {m.links.map((l) => (
                          <BotLink
                            key={l.label}
                            link={l}
                            onNavigate={() => setOpen(false)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className={styles.row}>
                  <div
                    className={`${styles.bubble} ${styles.bot} ${styles.typing}`}
                    aria-label="Assistant is typing"
                  >
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}
            </div>

            {chips.length > 0 && (
              <div className={styles.chips}>
                {chips.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={styles.chip}
                    onClick={() => send(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            <form className={styles.form} onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about stays, menu, places..."
                className={styles.input}
                aria-label="Type your message"
                autoComplete="off"
              />
              <button
                type="submit"
                className={styles.send}
                disabled={!input.trim() || typing}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </>
      )}
    </>
  );
}