import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../projects";
import Artwork from "../Artwork";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function projectFor({ params }: Props) {
  const { slug } = await params;
  return projects.find(project => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return { title: (await projectFor(props)).name };
}

export default async function Detail(props: Props) {
  const project = await projectFor(props);
  return (
    <main className={styles.project} aria-label={project.name}>
      <Link className={`roll ${styles.back}`} href="/works" prefetch={false}><span>Back</span></Link>
      <div className={styles.info}>
        <p>{project.description}</p>
        <a className="roll" href={project.href} target="_blank" rel="noopener noreferrer">
          <span>View project on GitHub</span>
        </a>
      </div>
      <div className={styles.media}><Artwork project={project} /></div>
    </main>
  );
}
