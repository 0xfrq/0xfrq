import Lorenz from "./components/Lorenz";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main data-home className={styles.home}>
      <Lorenz />
    </main>
  );
}
