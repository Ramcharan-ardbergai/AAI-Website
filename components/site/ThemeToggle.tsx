"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { flushSync } from "react-dom";
import { setColorMode, useColorMode, type ColorMode } from "@/lib/color-mode";

type ThemeTransition = { finished: Promise<void> };
type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => ThemeTransition;
};

function switchColorMode(mode: ColorMode, button: HTMLButtonElement, clientX: number, clientY: number) {
  const viewTransitionDocument = document as TransitionDocument;
  if (!viewTransitionDocument.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setColorMode(mode);
    return;
  }

  const rect = button.getBoundingClientRect();
  const x = clientX || rect.left + rect.width / 2;
  const y = clientY || rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const root = document.documentElement;
  root.style.setProperty("--theme-reveal-x", `${x}px`);
  root.style.setProperty("--theme-reveal-y", `${y}px`);
  root.style.setProperty("--theme-reveal-radius", `${radius}px`);

  const transition = viewTransitionDocument.startViewTransition(() => {
    flushSync(() => setColorMode(mode));
  });
  const cleanup = () => {
    root.style.removeProperty("--theme-reveal-x");
    root.style.removeProperty("--theme-reveal-y");
    root.style.removeProperty("--theme-reveal-radius");
  };
  transition.finished.then(cleanup, cleanup);
}

export function ThemeToggle() {
  const mode = useColorMode();
  const next = mode === "dark" ? "light" : "dark";
  const Icon = next === "light" ? SunIcon : MoonIcon;

  return (
    <button
      type="button"
      onClick={(event) => switchColorMode(next, event.currentTarget, event.clientX, event.clientY)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line text-mist transition-colors hover:border-lavender hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
