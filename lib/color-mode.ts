import { useSyncExternalStore } from "react";

export type ColorMode = "dark" | "light";

const storageKey = "ardberg-color-mode";
const changeEvent = "ardberg-color-mode-change";
/** The CSS class in globals.css that carries each mode's colours. */
export const modeClass = { dark: "palette-graphite", light: "palette-violet" } as const;

function read(): ColorMode {
  try {
    return localStorage.getItem(storageKey) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function subscribe(update: () => void) {
  window.addEventListener(changeEvent, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(changeEvent, update);
    window.removeEventListener("storage", update);
  };
}

export function setColorMode(mode: ColorMode) {
  try {
    localStorage.setItem(storageKey, mode);
  } catch {
    /* storage blocked: the choice cannot be kept */
  }
  window.dispatchEvent(new Event(changeEvent));
}

/** Dark unless the visitor has chosen light. */
export function useColorMode() {
  return useSyncExternalStore(subscribe, read, (): ColorMode => "dark");
}
