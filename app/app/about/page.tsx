import Link from "next/link";
import styles from "./page.module.css";

export const metadata = { title: "About" };

export default function About() {
  return (
    <main className="centered">
      <section className={styles.bio}>
        <h1>Learning by<br />building things.</h1>
        <p>
          I’m Fariq, a Computer Science undergraduate and developer from
          Indonesia. I work on operating systems, machine learning, and tools
          for developers.
        </p>
        <p>
          I like taking things apart and building them from scratch. One of my
          projects is OaSis, a small operating system written in C.
        </p>
        <div className={styles.links}>
          <Link className="roll" href="/blog" prefetch={false}><span>Writing</span></Link>
          <Link className="roll" href="/bookshelf" prefetch={false}><span>Bookshelf</span></Link>
        </div>
      </section>
    </main>
  );
}
