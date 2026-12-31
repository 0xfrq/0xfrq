import Link from "next/link";
import styles from "./page.module.css";

export default function Writing({ range, children }: { range?: string; children: React.ReactNode }) {
  return (
    <main className={styles.paper}>
      <header className={styles.header}>
        <Link href="/about"><span aria-hidden="true">←</span> About</Link>
        <h1>Writing<span>.</span></h1>
        <span className={styles.range}>{range}</span>
      </header>
      {children}
      <div className={styles.end} aria-hidden="true">❦</div>
    </main>
  );
}
