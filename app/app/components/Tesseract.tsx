"use client";

import { useEffect, useRef, useState } from "react";
import { createRenderer } from "../lib/tesseract";
import styles from "../page.module.css";

export default function Tesseract() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const motion = useRef({ paused: false, refresh: () => {} });
  const dragged = useRef(false);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const draw = createRenderer(ctx);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const nav = document.getElementById("navigation") as HTMLDialogElement;
    const state = motion.current;
    let frame = 0;
    let previous = 0;
    let age = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let startX = 0, startY = 0;

    function tick(now: number) {
      const elapsed = now - previous;
      if (previous && elapsed < 1000 / 30 - 1) {
        frame = requestAnimationFrame(tick);
        return;
      }
      age += previous ? Math.min(.07, elapsed / 1000) : 0;
      previous = now;
      x += (targetX - x) * .13;
      y += (targetY - y) * .13;
      draw(1.5 + age, x, y, Math.min(1, age / .99));
      if (!state.paused) frame = requestAnimationFrame(tick);
    }

    function refresh() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (document.hidden || nav.open) return;
      const size = Math.round(el.clientWidth * Math.min(devicePixelRatio, 1.5));
      if (el.width !== size) el.width = el.height = size;
      if (state.paused) age = Math.max(age, 1);
      tick(performance.now());
    }
    function preference() {
      state.paused = reduced.matches;
      setPaused(state.paused);
      refresh();
    }
    function start(event: PointerEvent) {
      startX = event.clientX;
      startY = event.clientY;
      dragged.current = false;
    }
    function move(event: PointerEvent) {
      if (event.buttons && Math.hypot(event.clientX - startX, event.clientY - startY) > 5) {
        dragged.current = true;
      }
      if (state.paused || nav.open) return;
      targetX = (event.clientX / innerWidth - .5) * 1.6;
      targetY = (.5 - event.clientY / innerHeight) * 1.6;
    }

    state.refresh = refresh;
    preference();
    const observer = new MutationObserver(refresh);
    observer.observe(nav, { attributes: true, attributeFilter: ["open"] });
    const events = new AbortController();
    const options = { signal: events.signal };
    reduced.addEventListener("change", preference, options);
    window.addEventListener("resize", refresh, options);
    window.addEventListener("pointerdown", start, options);
    window.addEventListener("pointermove", move, options);
    document.addEventListener("visibilitychange", refresh, options);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      events.abort();
    };
  }, []);

  function toggle() {
    motion.current.paused = !paused;
    setPaused(!paused);
    motion.current.refresh();
  }

  return (
    <button className={styles.scene} aria-pressed={paused}
      aria-label="Pause tesseract rotation"
      onClick={event => { if (!event.detail || !dragged.current) toggle(); }}>
      <canvas width="640" height="640" ref={canvas} aria-hidden="true" />
      <span aria-hidden="true">{paused ? "Play" : "Pause"}</span>
    </button>
  );
}
