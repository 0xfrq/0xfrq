import Link from "next/link";
import { projects } from "./projects";
import Artwork from "./Artwork";
import styles from "./page.module.css";

export const metadata = { title: "Works" };

export default function Works() {
  return (
    <main className="centered">
      <section className={styles.gallery} aria-label="Selected works">
        {projects.map(project => (
          <Link key={project.slug} href={`/works/${project.slug}`} prefetch={false}
            className={styles.tile} aria-label={project.name + ". " + project.summary}>
            <div className={styles.picture}><Artwork project={project} /></div>
            <span className={styles.title}>{project.name}</span>
            <span className={styles.summary}>{project.summary}</span>
          </Link>
        ))}
        <Link href="/projects" prefetch={false} className={`roll ${styles.all}`}>
          <span>All projects</span>
        </Link>
      </section>
    </main>
  );
}
