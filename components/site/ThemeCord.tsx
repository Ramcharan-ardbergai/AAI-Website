"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { stepCord } from "./cord-physics";
import "./ThemeCord.css";

const storageKey = "ardberg-color-mode";
type Mode = "light" | "dark";

export function ThemeCord() {
  const [mode, setMode] = useState<Mode>("light");
  const button = useRef<HTMLButtonElement>(null);
  const wire = useRef<SVGPathElement>(null);
  const bead = useRef<HTMLSpanElement>(null);
  const motion = useRef({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, down: false });
  const start = useRef<{ x: number; y: number } | null>(null);
  const wake = useRef<() => void>(() => {});
  const suppressClick = useRef(false);
  const changing = useRef(false);
  const apply = (next: Mode) => {
    document.documentElement.dataset.colorMode = next;
    setMode(next);
    window.dispatchEvent(new Event("nano-theme"));
  };
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(storageKey); } catch { /* System fallback. */ }
      apply(saved === "dark" || saved === "light" ? saved : system.matches ? "dark" : "light");
    };
    sync();
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => { system.removeEventListener("change", sync); window.removeEventListener("storage", sync); };
  }, []);

  useEffect(() => {
    let frame = 0;
    let previous = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const paint = () => {
      const s = motion.current;
      if (bead.current) bead.current.style.transform = `translate(calc(-50% + ${s.x}px), ${s.y}px)`;
      const length = Math.hypot(s.x, 27 + s.y);
      const slack = Math.max(0, 27 - length);
      const bend = Math.max(-12, Math.min(12, -s.vx * 0.045));
      // Taut when stretched, bowed and swaying as tension relaxes.
      wire.current?.setAttribute("d", `M22 9 C${22 + s.x * 0.3 + bend} ${18 + s.y * 0.3 + slack} ${22 + s.x * 0.7 + bend} ${27 + s.y * 0.7 + slack} ${22 + s.x} ${36 + s.y}`);
    };
    const tick = (stamp: number) => {
      frame = 0;
      const dt = Math.min(1 / 30, (stamp - (previous || stamp - 16)) / 1000);
      previous = stamp;
      const s = motion.current;
      if (reduced.matches) { s.x = 0; s.y = 0; s.vx = 0; s.vy = 0; }
      else stepCord(s, dt);
      paint();
      if (s.down || Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.vx) + Math.abs(s.vy) > 0.08) frame = requestAnimationFrame(tick);
      else { s.x = 0; s.y = 0; s.vx = 0; s.vy = 0; paint(); }
    };
    wake.current = () => { if (!frame) { previous = 0; frame = requestAnimationFrame(tick); } };
    return () => { cancelAnimationFrame(frame); wake.current = () => {}; };
  }, []);

  const toggle = async () => {
    if (changing.current) return;
    const next = document.documentElement.dataset.colorMode === "dark" ? "light" : "dark";
    const box = bead.current?.getBoundingClientRect();
    const x = box ? box.left + box.width / 2 : innerWidth - 40;
    const y = box ? box.top + box.height / 2 : 40;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const commit = () => {
      try { localStorage.setItem(storageKey, next); } catch { /* Session preference. */ }
      apply(next);
    };
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { commit(); return; }
    changing.current = true;
    const root = document.documentElement;
    root.classList.add("theme-revealing");
    root.style.setProperty("--theme-reveal-x", `${x}px`);
    root.style.setProperty("--theme-reveal-y", `${y}px`);
    root.style.setProperty("--theme-reveal-radius", `${radius}px`);
    try {
      // Rendering is paused during this callback: awaiting animation frames here
      // can stall the transition. Commit synchronously and animate the snapshot.
      const transition = document.startViewTransition(() => flushSync(commit));
      const timeout = window.setTimeout(() => transition.skipTransition(), 2000);
      try { await transition.finished; }
      finally { window.clearTimeout(timeout); }
    } catch { commit(); }
    finally { root.classList.remove("theme-revealing"); changing.current = false; }
  };
  const release = () => {
    start.current = null;
    const s = motion.current;
    s.down = false; s.tx = 0; s.ty = 0;
    wake.current();
  };
  const label = `Switch to ${mode === "dark" ? "light" : "dark"} mode`;
  return (
    <button ref={button} type="button" className="theme-cord" role="switch" aria-checked={mode === "dark"}
      aria-label="Dark mode" title={`${label} - click or pull down`}
      onPointerDown={(event) => {
        if (event.button !== 0 || changing.current) return;
        suppressClick.current = false;
        start.current = { x: event.clientX - motion.current.x, y: event.clientY - motion.current.y };
        motion.current.down = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        wake.current();
      }}
      onPointerMove={(event) => {
        if (!start.current) return;
        motion.current.tx = 75 * Math.tanh((event.clientX - start.current.x) / 75);
        motion.current.ty = Math.max(-15, 120 * Math.tanh((event.clientY - start.current.y) / 120));
        if (Math.hypot(motion.current.tx, motion.current.ty) > 5) suppressClick.current = true;
      }}
      onPointerUp={(event) => {
        if (!start.current) return;
        if (motion.current.ty >= 24) void toggle();
        release();
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={() => { suppressClick.current = true; release(); }}
      onLostPointerCapture={release}
      onClick={(event) => { if (event.detail === 0 || !suppressClick.current) void toggle(); suppressClick.current = false; }}>
      <span className="theme-cord-fixture" aria-hidden="true" />
      <svg className="theme-cord-rope" width="44" height="52" aria-hidden="true"><path ref={wire} d="M22 9 Q22 22 22 36" /></svg>
      <span ref={bead} className="theme-cord-bead" aria-hidden="true" />
      <span className="theme-cord-tip" aria-hidden="true">{label}</span>
    </button>
  );
}
