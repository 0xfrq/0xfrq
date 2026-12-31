"use client";

import { useState, useEffect } from "react";
import styles from "./page.module.css";

const email = "hitme@fariqdoing.tech";

export default function Email() {
  const [status, setStatus] = useState<"copied" | "manual" | null>(null);

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus(null), 1800);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className={styles.email}>
      {status === "manual" ? (
        <a className="roll" href={"mailto:" + email}><span>{email}</span></a>
      ) : (
        <button aria-label={"Copy " + email} className="roll" onClick={copy}>
          <span>{email}</span>
        </button>
      )}
      <span role="status">
        {status === "copied" && "Copied!"}
        {status === "manual" && "Open in mail app"}
      </span>
    </div>
  );
}
