"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./page.module.css";

type Repo = {
  name: string;
  href: string;
  language: { name: string } | null;
  description: string | null;
  stars: number;
  lastCommit?: string | null;
};

type Snapshot = { file: string; alt: string; summary: string; caption: string };

// Pin order changes with the GitHub sync. Match captures by repository, including the owner.
const captures: Record<string, Snapshot> = {
  "https://github.com/0xfrq/afk.": {
    file: "afk",
    alt: "The afk. overlay displaying a keyboard shortcut tip.",
    summary: "A desktop agent for Windows.",
    caption: "The Windows answer overlay with a sample reply.",
  },
  "https://github.com/0xfrq/vynl": {
    file: "vynl",
    alt: "Vynl’s Android category browser with genre artwork.",
    summary: "An audio player for Android.",
    caption: "Browse Categories, rendered from the Android app’s Compose components.",
  },
  "https://github.com/0xfrq/OaSis": {
    file: "oasis",
    alt: "OaSis shell listing available commands in Indonesian.",
    summary: "A 32-bit operating system written in C and assembly.",
    caption: "The help command in the OaSis shell running in QEMU.",
  },
  "https://github.com/renaro-labs/assetivo": {
    file: "assetivo",
    alt: "Assetivo storefront showing the featured collection and jersey designs.",
    summary: "A marketplace for digital design files.",
    caption: "The storefront from the repository’s saved production build.",
  },
  "https://github.com/0xfrq/spo-taskbar": {
    file: "spo-taskbar",
    alt: "The Windows lyrics overlay displaying a sample line.",
    summary: "Synced lyrics on the Windows taskbar.",
    caption: "The Tk overlay with a sample line from a local timing test.",
  },
  "https://github.com/0xfrq/gitauto": {
    file: "gitauto",
    alt: "GitAuto committing two source files and pushing to a local Git repository.",
    summary: "A single command to stage, commit, and push changes.",
    caption: "GitAuto running in a test repository with a local remote.",
  },
};

function RepoLink({ repo }: { repo: Repo }) {
  return (
    <a className="roll" href={repo.href} target="_blank" rel="noopener noreferrer"
      aria-label={`Open ${repo.name} on GitHub`}>
      <span>{repo.name} ↗</span>
    </a>
  );
}

function Picture({ shot, eager }: { shot: Snapshot; eager: boolean }) {
  return (
    <span className={styles.picture} data-project={shot.file}>
      <Image src={`/projects/${shot.file}.webp`} alt={shot.alt} fill unoptimized
        loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />
    </span>
  );
}

export default function Gallery({ repos }: { repos: Repo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Repo | null>(null);
  const available = repos.filter(repo => captures[repo.href]);

  function step(direction: number) {
    const index = available.findIndex(repo => repo.href === selected?.href);
    setSelected(available[(index + direction + available.length) % available.length]);
  }

  return (
    <>
      <div className={styles.grid}>
        {repos.map((repo, index) => {
          const shot = captures[repo.href];
          return (
            <article className={styles.project} key={repo.href}>
              {shot && (
                <button className={styles.preview} aria-haspopup="dialog"
                  aria-label={`Enlarge ${repo.name} screenshot`}
                  onClick={() => {
                    setSelected(repo);
                    dialog.current?.showModal();
                  }}>
                  <Picture shot={shot} eager={index < 2} />
                </button>
              )}
              <div className={styles.row}>
                <h2><RepoLink repo={repo} /></h2>
                <span>{repo.language?.name}</span>
              </div>
              <p>{shot?.summary ?? repo.description}</p>
            </article>
          );
        })}
      </div>

      <dialog ref={dialog} className={styles.viewer} aria-label="Project screenshots"
        onClose={() => setSelected(null)}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div className={styles.controls}>
          <button className="roll" onClick={() => dialog.current?.close()}>
            <span>Close</span>
          </button>
          {available.length > 1 && (
            <>
              <button className="roll" onClick={() => step(-1)}><span>← Previous</span></button>
              <button className="roll" onClick={() => step(1)}><span>Next →</span></button>
            </>
          )}
        </div>
        {selected && (
          <figure aria-live="polite">
            <Picture key={selected.href} shot={captures[selected.href]} eager />
            <figcaption>
              <h2><RepoLink repo={selected} /></h2>
              <p>{captures[selected.href].caption}</p>
              <p className={styles.meta}>
                {[selected.language?.name,
                  selected.stars === 1 ? "1 star" : selected.stars + " stars",
                  selected.lastCommit && "Updated " + selected.lastCommit.slice(0, 10),
                ].filter(Boolean).join(" · ")}
              </p>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
