"use client";

import { useEffect } from "react";

let frame = 0;

function cancelGuidedScroll() {
  if (!frame) return;
  cancelAnimationFrame(frame);
  frame = 0;
}

export function scrollThroughTo(target: HTMLElement) {
  cancelGuidedScroll();

  const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0;
  const targetMargin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  const destination = Math.max(0, window.scrollY + target.getBoundingClientRect().top - Math.max(headerHeight, targetMargin));
  const start = window.scrollY;
  const distance = destination - start;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || Math.abs(distance) < 2) {
    window.scrollTo({ top: destination, behavior: "instant" });
    return;
  }

  const duration = Math.min(10000, Math.max(900, Math.abs(distance) / 900 * 1000));
  const started = performance.now();
  const tick = (now: number) => {
    const progress = Math.min(1, (now - started) / duration);
    const eased = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    window.scrollTo({ top: start + distance * eased, behavior: "instant" });

    if (progress < 1) frame = requestAnimationFrame(tick);
    else frame = 0;
  };
  frame = requestAnimationFrame(tick);
}

export function GuidedSectionNavigation() {
  useEffect(() => {
    const navigateToAnchor = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const source = event.target;
      if (!(source instanceof Element)) return;
      const link = source.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;

      let id: string;
      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      window.history.pushState(null, "", url.href);
      scrollThroughTo(target);
    };
    const interrupt = () => cancelGuidedScroll();

    document.addEventListener("click", navigateToAnchor, true);
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    window.addEventListener("pointerdown", interrupt, { passive: true });
    window.addEventListener("keydown", interrupt);

    return () => {
      cancelGuidedScroll();
      document.removeEventListener("click", navigateToAnchor, true);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("pointerdown", interrupt);
      window.removeEventListener("keydown", interrupt);
    };
  }, []);

  return null;
}
