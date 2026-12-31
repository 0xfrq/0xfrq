import Link from "next/link";
import repos from "@/data/pinned-repos.json";
import ContributionGraph from "../components/ContributionGraph";
import Gallery from "./Gallery";
import styles from "./page.module.css";

export const metadata = { title: "All projects" };

export default function Projects() {
  return (
    <main className={styles.archive}>
      <Link className="roll" href="/works" prefetch={false}><span>← Works</span></Link>
      <header className={styles.heading}>
        <h1>All projects</h1>
        <a className="roll" href="https://github.com/0xfrq" target="_blank" rel="noopener noreferrer">
          <span>Pinned on GitHub ↗</span>
        </a>
      </header>
      {repos.length ? <Gallery repos={repos} /> : <p>No repositories pinned yet.</p>}
      <section id="activity" className={styles.activity}>
        <h2>GitHub activity</h2>
        <ContributionGraph />
      </section>
    </main>
  );
}
