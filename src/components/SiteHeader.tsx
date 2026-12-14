"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
const items = [
  ["/", "Accueil"],
  ["/projects", "Projets"],
  ["/tools", "Outils"],
  ["/games", "Jeux"],
  ["/#about", "À propos"],
];
export default function SiteHeader() {
  const path = usePathname();
  const [open, set] = useState(false);
  return (
    <header className="mast">
      <div className="wrap">
        <Link href="/" className="brand" onClick={() => set(false)}>
          <Image src="/images/ajk-dev.svg" width={136} height={45} alt="Anamol Jang Karki ? Accueil" priority />
        </Link>
        <nav
          aria-label="Navigation principale"
          id="menu"
          className={open ? "shown" : ""}
        >
          {items.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={() => set(false)}
              aria-current={
                path === href || path.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          className="key contact"
          href="/contact"
          onClick={() => set(false)}
        >
          Contact <span>↗</span>
        </Link>
        <button
          aria-controls="menu"
          aria-expanded={open}
          className="toggle"
          onClick={() => set(!open)}
        >
          {open ? "Fermer" : "Menu"}
        </button>
      </div>
    </header>
  );
}
