"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import styles from "./SiteNav.module.css";

const links = [
  ["/", "Home"],
  ["/works", "Works"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function SiteNav() {
  const path = usePathname();
  const panel = useRef<HTMLDialogElement>(null);
  const home = path === "/";
  const archive = ["/blog", "/projects", "/bookshelf"].includes(path);

  if (path.startsWith("/works/")) return null;

  const name = (
    <Link href="/" prefetch={false} className={styles.brand} aria-label="Fariq home"
      onNavigate={() => { if (home) panel.current?.close(); }}>
      <span>© </span>Fariq
    </Link>
  );

  return (
    <>
      <header className={styles.frame} data-home={home} data-archive={archive}>
        {home ? <h1>Fariq · Independent Developer</h1> : name}
        <button className="roll" aria-haspopup="dialog" aria-controls="navigation"
          onClick={() => panel.current?.showModal()}>
          <span>{home ? "Click here to explore" : "Menu"}</span>
        </button>
      </header>
      {/* Keep the menu over the old page until the new route commits. */}
      <dialog key={path} ref={panel} id="navigation" className={styles.panel} aria-label="Site navigation">
        <div className={styles.frame}>
          {name}
          <button autoFocus className="roll" onClick={() => panel.current?.close()}>
            <span>Close</span>
          </button>
        </div>
        <nav className={styles.menu}>
          {links.map(([url, label]) => (
            <Link key={url} href={url} prefetch={false}
              aria-current={path === url ? "page" : undefined}
              onNavigate={() => { if (path === url) panel.current?.close(); }}>
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </dialog>
    </>
  );
}
