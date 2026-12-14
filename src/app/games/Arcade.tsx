import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Arcade.module.css";

export default function Arcade({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  return (
    <main className={styles.arcade}>
      <div className={styles.head}>
        <Link href="/games">← Jeux</Link>
        <h1>{name}</h1>
        <span aria-hidden="true">● ● ●</span>
      </div>
      {children}
    </main>
  );
}
