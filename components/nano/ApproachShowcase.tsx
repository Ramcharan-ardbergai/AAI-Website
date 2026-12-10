"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { approach } from "@/lib/version2-content";
import { approachScreens } from "@/components/version2/clips/screens/services";
import { beats, type Scene } from "@/components/version2/clips/kit";
import { useMedia } from "@/components/version2/sections/motion";
import { Container } from "@/components/version2/site/Container";
import { Eyebrow } from "@/components/version2/site/Section";
import "./ApproachShowcase.css";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const subscribeHydration = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

function ShowcaseVisual({ scene, time }: { scene: Scene; time: number }) {
  const hydrated = useSyncExternalStore(subscribeHydration, clientReady, serverReady);
  const beat = time >= beats[1] ? 2 : time >= beats[0] ? 1 : 0;
  return (
    <figure className="approach-showcase-visual">
      <figcaption>
        <span className="sr-only">{scene.story.join(" ")}</span>
        {scene.story.map((line, index) => <span key={line} aria-hidden="true" style={{ opacity: beat === index ? 1 : 0 }}>{line}</span>)}
      </figcaption>
      <svg viewBox="0 0 480 300" className="font-sans" aria-hidden="true">{hydrated && scene.draw(time)}</svg>
    </figure>
  );
}

/** Vertical sticky showcases, progressively covered by the following step. */
export function ApproachShowcase() {
  const root = useRef<HTMLElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const layered = useMedia("(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const [times, setTimes] = useState([9, 9, 9]);

  useEffect(() => {
    if (!root.current || !stack.current) return;
    const header = root.current.closest(".nano-company")?.querySelector(".site-header");
    const panels = Array.from(stack.current.querySelectorAll<HTMLElement>(".approach-showcase-panel"));
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!root.current || !stack.current) return;
      const top = (header?.getBoundingClientRect().height ?? 64) + 20;
      root.current.style.setProperty("--approach-top", `${top}px`);
      const stackTop = stack.current.getBoundingClientRect().top;
      // Measure untransformed flow positions: shrinking a surface must not feed
      // back into the scroll calculation or move its sticky anchor.
      const gap = parseFloat(getComputedStyle(stack.current).rowGap) || 0;
      let flowOffset = 0;
      const starts = panels.map((panel) => {
        const start = stackTop + flowOffset;
        flowOffset += panel.offsetHeight + gap;
        return start;
      });
      const nextTimes = panels.map((panel, index) => {
        // Keep the scene developing during its pinned reading interval, not
        // already complete when the panel first reaches the sticky position.
        const leadIn = window.innerHeight * 0.04;
        const progress = layered
          ? clamp((top + leadIn - starts[index]) / Math.max(1, leadIn + gap * 0.85))
          : clamp((window.innerHeight * 0.75 - starts[index]) / Math.max(1, window.innerHeight * 0.65));
        const cover = layered && index < panels.length - 1
          ? clamp((window.innerHeight - starts[index + 1]) / Math.max(1, window.innerHeight - top)) : 0;
        
        // Apply visual transformations based on scroll progress
        const visual = panel.querySelector('.approach-showcase-visual') as HTMLElement;
        if (visual) {
          // Fade and slide visuals based on cover progress
          const visualOpacity = 1;
          const visualTranslateY = layered ? cover * 20 : 0; // Slide up slightly when covered
          visual.style.opacity = String(visualOpacity);
          visual.style.transform = `translateY(${visualTranslateY}px)`;
        }
        
        panel.style.setProperty("--showcase-scale", String(1 - cover * 0.06));
        panel.style.setProperty("--showcase-dim", String(cover * 0.42));
        return reduced ? 9 : 0.8 + progress * 8.2;
      });
      setTimes((previous) => previous.every((value, index) => value === nextTimes[index]) ? previous : nextTimes);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(root.current);
    panels.forEach((panel) => observer.observe(panel));
    if (header) observer.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [layered, reduced]);

  return (
    <section ref={root} id="approach" className="approach-showcase relative" data-layered={layered} aria-labelledby="approach-showcase-title">
      {/* Smooth blend from previous section */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-panel/80 via-graphite/30 to-transparent" aria-hidden="true" />
      {/* Smooth transition to next section */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-40 bg-gradient-to-b from-transparent via-graphite/20 to-panel/60" aria-hidden="true" />
      <Container>
        <header className="approach-showcase-heading">
          <Eyebrow>{approach.eyebrow}</Eyebrow>
          <h2 id="approach-showcase-title" className="font-heading">{approach.title}</h2>
          <p>{approach.lead}</p>
        </header>
        <div ref={stack} className="approach-showcase-stack">
          {approach.steps.map((step, index) => <article key={step.title} className="approach-showcase-panel" aria-labelledby={`approach-showcase-step-${index}`}>
            <div className="approach-showcase-surface">
              <div className="approach-showcase-copy">
                <p className="approach-showcase-number font-mono">0{index + 1}</p>
                <h3 id={`approach-showcase-step-${index}`} className="font-heading">{step.title}</h3>
                <p className="approach-showcase-description">{step.body}</p>
              </div>
              <ShowcaseVisual scene={approachScreens[index]} time={times[index]} />
              <div className="approach-showcase-dim" aria-hidden="true" />
            </div>
          </article>)}
        </div>
      </Container>
    </section>
  );
}
