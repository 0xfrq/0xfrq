"use client";

import { useEffect, useRef, useState } from "react";
import { createLorenz } from "../lib/lorenz";
import styles from "../page.module.css";

export default function Lorenz() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const controls = useRef({ toggle() {}, reset() {} });

  useEffect(() => {
    const el = canvas.current!;
    const button = el.parentElement!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const nav = document.getElementById("navigation") as HTMLDialogElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let scene = createLorenz(ctx);
    let stopped = reduced.matches;
    let frame = 0, previous = 0, time = 0;
    let yaw = 0, pitch = 0, tiltX = 0, tiltY = 0;
    let hoverX = 0, hoverY = 0, spin = 0;
    let drag: { id: number; x: number; y: number; moved: boolean; last: number } | null = null;

    function render(dt: number) {
      time += dt;
      const ease = 1 - Math.exp(-dt * 6);
      tiltX += (hoverX - tiltX) * ease;
      tiltY += (hoverY - tiltY) * ease;
      if (!drag) {
        yaw += spin * dt;
        spin *= Math.exp(-dt * 3);
      }
      scene.draw(dt, Math.PI / 4 + yaw + tiltX + .36 * Math.sin(time * .26),
        .24 + pitch + tiltY + .23 * Math.sin(time * .37));
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      const elapsed = now - previous;
      if (elapsed < 1000 / 30 - 1) return;
      render(Math.min(.08, elapsed / 1000));
      previous = now;
    }

    function refresh() {
      cancelAnimationFrame(frame);
      if (document.hidden || nav.open) return;
      const size = Math.round(el.clientWidth * Math.min(devicePixelRatio, 1.5));
      if (el.width !== size) el.width = el.height = size;
      render(0);
      previous = performance.now();
      if (!stopped) frame = requestAnimationFrame(tick);
    }

    function pause(value: boolean) {
      stopped = value;
      spin = 0;
      setPaused(value);
      refresh();
    }

    function reset() {
      scene = createLorenz(ctx!);
      time = yaw = pitch = tiltX = tiltY = hoverX = hoverY = spin = 0;
      refresh();
    }

    function rotate(dx: number, dy: number) {
      yaw += dx;
      pitch = Math.max(-1.7, Math.min(1.2, pitch + dy));
      if (stopped) render(0);
    }

    function start(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      el.setPointerCapture(event.pointerId);
      spin = 0;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false, last: event.timeStamp };
    }

    function move(event: PointerEvent) {
      if (!drag) {
        if (!stopped && event.pointerType === "mouse" && !nav.open) {
          hoverX = (event.clientX / innerWidth - .5) * .8;
          hoverY = (event.clientY / innerHeight - .5) * .7;
        }
        return;
      }
      if (drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      const angle = 5 / el.clientWidth;
      rotate(dx * angle, dy * angle);
      const speed = dx * angle * 1000 / Math.max(8, event.timeStamp - drag.last);
      spin = stopped ? 0 : Math.max(-4, Math.min(4, speed));
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.last = event.timeStamp;
    }

    function launch(event?: PointerEvent) {
      const box = el.getBoundingClientRect();
      const x = event ? ((event.clientX - box.left) / box.width - .5) * el.width : 0;
      const y = event ? ((event.clientY - box.top) / box.height - .5) * el.height : 0;
      scene.trace(x, y, stopped);
      render(0);
    }

    function finish(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      if (event.type === "pointerup" && !drag.moved) launch(event);
      if (event.type !== "pointerup" || event.timeStamp - drag.last > 70) spin = 0;
      drag = null;
    }

    function key(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      switch (event.key) {
        case "ArrowLeft": rotate(-.16, 0); break;
        case "ArrowRight": rotate(.16, 0); break;
        case "ArrowUp": rotate(0, -.16); break;
        case "ArrowDown": rotate(0, .16); break;
        case " ": if (!event.repeat) pause(!stopped); break;
        case "r": reset(); break;
        default: return;
      }
      event.preventDefault();
    }

    controls.current = { toggle: () => pause(!stopped), reset };
    pause(stopped);
    const observer = new MutationObserver(refresh);
    observer.observe(nav, { attributes: true, attributeFilter: ["open"] });
    const events = new AbortController();
    const options = { signal: events.signal };
    reduced.addEventListener("change", () => pause(reduced.matches), options);
    window.addEventListener("resize", refresh, options);
    document.addEventListener("visibilitychange", refresh, options);
    el.addEventListener("pointerdown", start, options);
    // A single-finger rotation shouldn't start a browser fling and swallow the next tap.
    el.addEventListener("touchmove", event => {
      if (event.touches.length === 1 && event.cancelable) event.preventDefault();
    }, { ...options, passive: false });
    window.addEventListener("pointermove", move, options);
    el.addEventListener("pointerup", finish, options);
    el.addEventListener("lostpointercapture", finish, options);
    button.addEventListener("keydown", key, options);
    button.addEventListener("click", event => { if (!event.detail) launch(); }, options);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      events.abort();
    };
  }, []);

  return (
    <>
      <button className={styles.scene} aria-label="Add a trace to the Lorenz attractor"
        aria-describedby="lorenz-keys" aria-keyshortcuts="Enter Space ArrowLeft ArrowRight ArrowUp ArrowDown R">
        <canvas ref={canvas} width="640" height="640" aria-hidden="true" />
      </button>
      <div className={styles.controls}>
        <span className={styles.hint} aria-hidden="true">Drag to rotate · Tap to trace</span>
        <span id="lorenz-keys" className={styles.keys}>
          Arrows rotate · Enter adds a trace · Space toggles play · R resets
        </span>
        <button onClick={() => controls.current.toggle()}>{paused ? "Play" : "Pause"}</button>
        <button onClick={() => controls.current.reset()}>Reset</button>
      </div>
    </>
  );
}
