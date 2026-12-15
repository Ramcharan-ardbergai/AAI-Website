"use client";

import { useEffect, useRef, useState } from "react";
import { pageRail } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { scrollThroughTo } from "@/components/site/GuidedSectionNavigation";

/**
 * A reading bar under the header and, on wide screens, dots down the side that
 * show the current section and jump to any other.
 */
export function PageRail() {
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(pageRail[0].id);

  useEffect(() => {
    const update = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("scale", `${room > 0 ? Math.min(1, window.scrollY / room) : 0} 1`);
      // The last section whose top has passed the middle of the window.
      const middle = window.innerHeight / 2;
      const current = pageRail.findLast(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= middle);
      const atEnd = room > 0 && window.scrollY >= room - 4;
      setActive((atEnd ? pageRail[pageRail.length - 1] : (current ?? pageRail[0])).id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div ref={bar} className="fixed inset-x-0 top-16 z-40 h-0.5 origin-left bg-gradient-to-r from-lavender to-gold" style={{ scale: "0 1" }} aria-hidden="true" />
      <nav aria-label="Page sections" className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 min-[1400px]:block">
        <ul className="grid justify-items-end">
          {pageRail.map(({ id, label }) => (
            <li key={id}>
              {/* A plain scroll, so the "contact" dot does not open the contact window. */}
              <button type="button" aria-current={active === id ? "true" : undefined} onClick={() => {
                const target = document.getElementById(id);
                if (target) scrollThroughTo(target);
              }} className="group flex h-7 items-center gap-2 rounded-full px-1 focus-visible:outline-2 focus-visible:outline-lavender">
                <span className="pointer-events-none rounded-md border border-line bg-panel px-2 py-0.5 text-xs font-medium text-mist opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{label}</span>
                <span className={cn("block w-2 rounded-full transition-all duration-300", active === id ? "h-6 bg-lavender" : "h-2 bg-muted-foreground/50 group-hover:bg-lavender")} />
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
