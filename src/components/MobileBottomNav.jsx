"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Coffee, Compass, BedDouble } from "lucide-react";
import styles from "./MobileBottomNav.module.css";

const items = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/cafe", label: "Café", Icon: Coffee },
  { href: "/stays", label: "Stays", Icon: BedDouble },
  { href: "/explore", label: "Explore", Icon: Compass },
];
export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Mobile" className={styles.nav}>
      <ul className={styles.list}>
        {items.map(({ href, label, Icon }) => {
          // Home sirf "/" par active; baaki pages unke andar ke pages par bhi active
          const isActive =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={href} className={styles.item}>
              <Link
                href={href}
                className={styles.link}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon size={22} strokeWidth={isActive ? 2.4 : 1.8} aria-hidden="true" />
                <span className={styles.label}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}