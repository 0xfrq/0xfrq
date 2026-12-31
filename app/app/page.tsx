import Tesseract from "./components/Tesseract";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main data-home className={styles.home}>
      <Tesseract />
    </main>
  );
}
