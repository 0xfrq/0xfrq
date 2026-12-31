"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import calendar from "@/data/github-contributions.json";
import CommitRally from "./CommitRally";
import { intensity } from "../lib/rally";
import styles from "./ContributionGraph.module.css";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const days = calendar.weeks.flatMap(({ days }, column) =>
  days.map(day => ({ ...day, column, row: new Date(day.date).getUTCDay() }))
);
const total = days.reduce((sum, day) => sum + day.count, 0);
const active = days.filter(day => day.count > 0).length;
const months = days.filter(day => new Date(day.date).getUTCDate() === 1 &&
  day.column < calendar.weeks.length - 1);

export default function ContributionGraph() {
  const [index, setIndex] = useState(days.length - 1);
  const [playing, setPlaying] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  if (!days.length || calendar.source !== "github") return <p>Activity is unavailable.</p>;
  const { date, count } = days[index];
  const label = dateFormat.format(new Date(date)) + " · " + count +
    (count === 1 ? " contribution" : " contributions");

  function select(next: number) {
    const selected = Math.max(0, Math.min(days.length - 1, next));
    setIndex(selected);
    grid.current?.querySelector(`[data-day="${selected}"]`)?.scrollIntoView({
      block: "nearest", inline: "nearest",
    });
  }

  function navigate(event: KeyboardEvent) {
    switch (event.key) {
      case "ArrowLeft": select(index - 7); break;
      case "ArrowRight": select(index + 7); break;
      case "ArrowUp": select(index - 1); break;
      case "ArrowDown": select(index + 1); break;
      case "Home": select(0); break;
      case "End": select(days.length - 1); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.top}>
        <p>{total.toLocaleString("en-US")} contributions on {active} active days</p>
        {active > 0 && <button className={styles.play} aria-haspopup="dialog" onClick={() => setPlaying(true)}>
          <span aria-hidden="true">▶</span> Play Commit Rally
        </button>}
      </div>
      <div className={styles.scroller} role="slider" aria-label="Daily GitHub contributions"
        aria-valuemin={0} aria-valuemax={days.length - 1} aria-valuenow={index}
        aria-valuetext={label} tabIndex={0} onKeyDown={navigate}>
        <div className={styles.grid} ref={grid}
          style={{ gridTemplateColumns: `repeat(${calendar.weeks.length}, 1fr)` }}
          aria-hidden="true">
          {months.map(day =>
            <span key={day.date} className={styles.month} style={{ gridColumn: day.column + 1 }}>
              {monthFormat.format(new Date(day.date))}
            </span>)}
          {days.map((day, i) => (
            <span key={day.date} className={styles.day} data-day={i}
              style={{ gridColumn: day.column + 1, gridRow: day.row + 2 }}
              data-level={intensity(day.count)} data-selected={i === index}
              onPointerEnter={event => { if (event.pointerType === "mouse") setIndex(i); }}
              onPointerUp={event => { if (event.button === 0) setIndex(i); }} />
          ))}
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.readout}>
          <button aria-label="Previous day" disabled={index === 0} onClick={() => select(index - 1)}>←</button>
          <button aria-label="Next day" disabled={index === days.length - 1} onClick={() => select(index + 1)}>→</button>
          <output>{label}</output>
        </div>
        <div className={styles.legend} aria-label="Contributions per day">
          0 {[0, 1, 2, 3, 4].map(n => <span key={n} data-level={n} />)} 20+
        </div>
      </div>
      {playing && <CommitRally onClose={() => setPlaying(false)} />}
    </div>
  );
}
