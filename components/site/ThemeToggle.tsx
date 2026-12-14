"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { setColorMode, useColorMode } from "@/lib/color-mode";

export function ThemeToggle() {
  const mode = useColorMode();
  const next = mode === "dark" ? "light" : "dark";
  const Icon = next === "light" ? SunIcon : MoonIcon;

  return (
    <button
      type="button"
      onClick={() => setColorMode(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line text-mist transition-colors hover:border-lavender hover:bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
