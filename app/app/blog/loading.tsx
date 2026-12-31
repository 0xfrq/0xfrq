import Writing from "./Writing";
import styles from "./page.module.css";

export default function Loading() {
  return <Writing><p className={styles.status} role="status">Loading posts…</p></Writing>;
}
