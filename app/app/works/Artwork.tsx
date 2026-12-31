import Image from "next/image";
import type { Project } from "./projects";
import styles from "./art.module.css";

export default function Artwork({ project }: { project: Project }) {
  return (
    <div className={styles.art} data-work={project.slug}>
      <div>
        <Image alt={project.alt} src={`/works/${project.slug}.webp`}
          fill unoptimized loading="eager" fetchPriority="high" />
      </div>
    </div>
  );
}
