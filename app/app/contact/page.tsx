import Email from "./Email";
import styles from "./page.module.css";

export const metadata = { title: "Contact" };

const profiles = [
  ["GitHub", "https://github.com/0xfrq"],
  ["LinkedIn", "https://www.linkedin.com/in/muhammad-fariq-faqih-04219b195/"],
  ["X (Twitter)", "https://x.com/0xfrqq"],
  ["Instagram", "https://instagram.com/0xfrqq"],
];

export default function Contact() {
  return (
    <main className="centered">
      <section className={styles.contact}>
        <h1>Start a conversation.</h1>
        <Email />
        {profiles.map(([label, url]) => (
          <a className="roll" key={url} href={url} target="_blank" rel="noopener noreferrer">
            <span>{label}</span>
          </a>
        ))}
      </section>
    </main>
  );
}
