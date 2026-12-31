"use client";

import { useEffect, useRef, useState } from "react";
import { Rally, roundCount, width } from "../lib/rally";
import styles from "./CommitRally.module.css";

const actions = { ready: "Launch", running: "Pause", paused: "Resume", lost: "Play again", won: "Play again" };
const bestKey = "fariq.rally.best";

function stats({ score, lives, round, phase, dates }: Rally) {
  return { score, lives, round, phase, dates };
}

export default function CommitRally({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const launch = useRef<HTMLButtonElement>(null);
  const action = useRef(() => {});
  const [game] = useState(() => new Rally());
  const [status, setStatus] = useState(() => stats(game));
  const [best, setBest] = useState(0);

  useEffect(() => {
    const panel = dialog.current!;
    const board = canvas.current!;
    const context = board.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    panel.showModal();
    launch.current?.focus({ preventScroll: true });
    let bestScore = 0;
    try { bestScore = Number(localStorage.getItem(bestKey)) || 0; } catch {}
    let frame = 0, last = 0;
    let left = false, right = false;
    let previous = stats(game);

    function draw() {
      game.draw(context, reduced.matches);
      if (game.score > bestScore) {
        bestScore = game.score;
        try { localStorage.setItem(bestKey, String(bestScore)); } catch {}
      }
      if (game.phase !== previous.phase || game.score !== previous.score || !last) {
        previous = stats(game);
        setStatus(previous);
        setBest(bestScore);
      }
    }

    function tick(now: number) {
      frame = 0;
      const seconds = Math.max(0, Math.min(.05, (now - last) / 1000));
      last = now;
      game.update(seconds, Number(right) - Number(left));
      draw();
      if (game.phase === "running" || (game.phase === "ready" && (left || right))) {
        frame = requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    action.current = () => {
      game.action();
      draw();
      if (game.phase === "running") schedule();
    };

    function resize() {
      const box = board.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const ratio = Math.min(devicePixelRatio, 2);
      board.width = Math.round(box.width * ratio);
      board.height = Math.round(box.height * ratio);
      const scale = board.width / width;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      game.resize(board.height / scale);
      draw();
    }

    function steer(event: PointerEvent) {
      if (!event.isPrimary || (game.phase !== "running" && game.phase !== "ready")) return;
      if (event.type === "pointerdown") {
        event.preventDefault();
        launch.current?.focus({ preventScroll: true });
        board.setPointerCapture(event.pointerId);
      }
      const box = board.getBoundingClientRect();
      game.steer((event.clientX - box.left) / box.width * width);
      if (game.phase === "ready") draw();
    }

    function key(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const down = event.type === "keydown";
      if (event.key === "ArrowLeft") left = down;
      else if (event.key === "ArrowRight") right = down;
      else if (event.key === " " && event.target === panel) {
        if (down && !event.repeat) action.current();
      } else return;
      event.preventDefault();
      if (down) schedule();
    }

    function pause() {
      left = right = false;
      if (game.phase === "running") action.current();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(board);
    const events = new AbortController();
    const options = { signal: events.signal };
    board.addEventListener("pointerdown", steer, options);
    board.addEventListener("pointermove", steer, options);
    panel.addEventListener("keydown", key, options);
    panel.addEventListener("keyup", key, options);
    window.addEventListener("blur", pause, options);
    document.addEventListener("visibilitychange", pause, options);
    resize();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      events.abort();
      panel.close();
    };
  }, [game]);

  const { phase, lives, round, score } = status;
  const finished = phase === "lost" || phase === "won";
  return (
    <dialog ref={dialog} className={styles.game} aria-labelledby="rally-title"
      onClose={event => { if (!event.currentTarget.open) onClose(); }}>
      <div className={styles.match}>
        <div className={styles.header}>
          <div>
            <h2 id="rally-title">Commit Rally</h2>
            <p>{status.dates}</p>
          </div>
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <div className={styles.stats}>
          <span>Round <b>{round + 1}/{roundCount}</b></span>
          <span>Score <b>{score}</b></span>
          <span>Best <b>{best}</b></span>
          <span>Lives <b>{lives}</b></span>
        </div>
        <div className={styles.field}>
          <canvas ref={canvas} role="img" aria-label="Paddle below a grid of active GitHub days"
            aria-describedby="rally-help" />
          {(finished || phase === "paused") && (
            <div className={styles.message} role="status">
              <strong>{phase === "won" ? "Calendar cleared" : finished ? "Game over" : "Paused"}</strong>
              <span>{score} points</span>
            </div>
          )}
        </div>
        <div className={styles.footer}>
          <p id="rally-help">Drag or use ← → to move. Score one point per contribution. Every fourth hit clears nearby blocks.</p>
          <button ref={launch} className={styles.action} onClick={() => action.current()}>
            {actions[phase]}
          </button>
        </div>
      </div>
    </dialog>
  );
}
