"use client";

import { useEffect, useRef, useState } from "react";
import "./ThemeCord.css";

const storageKey = "ardberg-color-mode";
type Mode = "light" | "dark";

export function ThemeCord() {
  const [mode, setMode] = useState<Mode>("light");
  const [pull, setPull] = useState(0);
  const drag = useRef<{ y: number; distance: number } | null>(null);
  const suppressClick = useRef(false);
  const apply = (next: Mode) => {
    document.documentElement.dataset.colorMode = next;
    setMode(next);
    window.dispatchEvent(new Event("nano-theme"));
  };
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(storageKey); } catch { /* System preference still works. */ }
      apply(saved === "dark" || saved === "light" ? saved : system.matches ? "dark" : "light");
    };
    sync();
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => { system.removeEventListener("change", sync); window.removeEventListener("storage", sync); };
  }, []);
  const toggle = () => {
    const next = mode === "dark" ? "light" : "dark";
    try { localStorage.setItem(storageKey, next); } catch { /* Session-only preference. */ }
    apply(next);
  };
  const label = `Switch to ${mode === "dark" ? "light" : "dark"} mode`;
  return (
    <button type="button" className="theme-cord" role="switch" aria-checked={mode === "dark"}
      aria-label="Dark mode" title={`${label} ? click or pull down`} data-pulling={pull > 0}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        suppressClick.current = false;
        drag.current = { y: event.clientY, distance: 0 };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!drag.current) return;
        const distance = Math.max(0, Math.min(40, event.clientY - drag.current.y));
        drag.current.distance = distance;
        setPull(distance);
      }}
      onPointerUp={(event) => {
        const distance = drag.current?.distance ?? 0;
        drag.current = null;
        setPull(0);
        suppressClick.current = distance > 5;
        if (distance >= 22) toggle();
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onPointerCancel={() => { drag.current = null; setPull(0); suppressClick.current = true; }}
      onLostPointerCapture={() => { drag.current = null; setPull(0); }}
      onClick={(event) => { if (event.detail === 0 || !suppressClick.current) toggle(); suppressClick.current = false; }}>
      <span className="theme-cord-fixture" aria-hidden="true" />
      <span className="theme-cord-wire" style={{ height: 24 + pull }} aria-hidden="true" />
      <span className="theme-cord-bead" style={{ transform: `translate(-50%, ${pull}px)` }} aria-hidden="true" />
      <span className="theme-cord-tip" aria-hidden="true">{label}</span>
    </button>
  );
}
