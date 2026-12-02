"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribe = (query: string) => (onChange: () => void) => {
  const list = window.matchMedia(query);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
};

/** Whether a media query matches. False while rendering on the server. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    subscribe(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** True while the element is on screen. */
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** The card leans toward the pointer and a soft light follows it. */
export function follow(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  const { style } = event.currentTarget;
  style.setProperty("--x", `${x * 100}%`);
  style.setProperty("--y", `${y * 100}%`);
  style.setProperty("--tilt-x", `${(0.5 - y) * 6}deg`);
  style.setProperty("--tilt-y", `${(x - 0.5) * 6}deg`);
}

export function rest(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--tilt-x");
  event.currentTarget.style.removeProperty("--tilt-y");
}
