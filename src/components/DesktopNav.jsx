"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const links = [
    { href: "/", label: "Home" },
    { href: "/cafe", label: "Café" },
    { href: "/stays", label: "Stays" },
    { href: "/explore", label: "Explore" },
    { href: "/contact", label: "Contact" },
];

export default function DesktopNav() {
    const pathname = usePathname();

    return (
        <nav aria-label="Primary" className={styles.nav}>
            <ul className={styles.navList}>
                {links.map(({ href, label }) => {
                    const isActive =
                        href === "/"
                            ? pathname === "/"
                            : pathname === href || pathname.startsWith(`${href}/`);
                    return (
                        <li key={href}>
                            <Link
                                href={href}
                                className={styles.navLink}
                                aria-current={isActive ? "page" : undefined}
                            >
                                {label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}