"use client";

import { useEffect, useRef } from "react";
import styles from "./CursorTrail.module.css";

export default function CursorTrail() {
  const trail = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = trail.current!;
    const enabled = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)"
    );
    let x = 0, y = 0, tailX = 0, tailY = 0;
    let frame = 0, previous = 0, tracking = false;

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      tracking = false;
      svg.style.visibility = "hidden";
    }

    function paint(now: number) {
      const elapsed = Math.max(0, now - previous);
      previous = now;
      const dx = tailX - x, dy = tailY - y;
      const length = Math.hypot(dx, dy);
      if (length < 1) return clear();

      // Only the ribbons lag behind. The browser owns the actual pointer.
      const size = Math.min(84, length);
      svg.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.atan2(dy, dx)}rad) scale(${size / 84},${Math.min(1, size / 40)})`;
      svg.style.opacity = String(Math.min(.85, size / 35));
      svg.style.visibility = "visible";
      const follow = 1 - Math.exp(-elapsed / 48);
      tailX += (x - tailX) * follow;
      tailY += (y - tailY) * follow;
      frame = requestAnimationFrame(paint);
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      if ((event.target as Element).closest("canvas, dialog, [role=slider], input, textarea, p, pre, code, :disabled")) {
        if (tracking) clear();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      if (!tracking) {
        tailX = x;
        tailY = y;
        tracking = true;
      } else if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(paint);
      }
    }

    const events = new AbortController();
    const options = { signal: events.signal };
    window.addEventListener("pointermove", move, options);
    document.documentElement.addEventListener("pointerleave", clear, options);
    document.addEventListener("visibilitychange", clear, options);
    window.addEventListener("blur", clear, options);
    enabled.addEventListener("change", clear, options);
    return () => {
      clear();
      events.abort();
    };
  }, []);

  return (
    <svg ref={trail} className={styles.trail} aria-hidden="true" width="86" height="24" viewBox="0 -12 86 24">
      <path fill="#ff4587" d="M3 0C28 -20 57 9 84 0C53 13 24 -13 3 0Z" />
      <path fill="#27bfff" d="M3 0C28 20 57 -9 84 0C53 -13 24 13 3 0Z" />
    </svg>
  );
}
