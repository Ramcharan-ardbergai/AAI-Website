"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { aboutArdbergaiDetails, intro } from "@/lib/version2-content";
import { introScenes } from "@/components/version2/clips/intro-art";
import { beats, type Scene } from "@/components/version2/clips/kit";
import { useMedia } from "@/components/version2/sections/motion";
import { Container } from "@/components/version2/site/Container";
import { Eyebrow } from "@/components/version2/site/Section";
import { dampScroll } from "@/components/version2/sections/scroll-motion";
import "./IntroPrinciples.css";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
const principles = aboutArdbergaiDetails.proof;
const subscribeHydration = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

/** Reuse the original SVG scenes; their clock is now the visitor's scroll. */
function PrincipleVisual({ scene, time }: { scene: Scene; time: number }) {
  const hydrated = useSyncExternalStore(subscribeHydration, clientReady, serverReady);
  const beat = time >= beats[1] ? 2 : time >= beats[0] ? 1 : 0;
  return (
    <figure className="intro-principles-figure">
      <figcaption>
        <span className="sr-only">{scene.story.join(" ")}</span>
        {scene.story.map((line, index) => <span key={line} aria-hidden="true" style={{ opacity: index === beat ? 1 : 0 }}>{line}</span>)}
      </figcaption>
      <svg viewBox="0 0 480 300" aria-hidden="true" className="font-sans">{hydrated && scene.draw(time)}</svg>
    </figure>
  );
}

export function IntroPrinciples() {
  const pinned = useMedia("(min-height: 700px) and (prefers-reduced-motion: no-preference)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const track = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [frames, setFrames] = useState([9, 9, 9]);
  const [manualActive, setManualActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    if (!track.current || !viewport.current) return;
    const header = track.current.closest(".nano-company, .orbit-world")?.querySelector(".site-header");
    let frame = 0;
    let eased: number | null = null;
    let lastStamp = 0;
    const update = (stamp = performance.now()) => {
      frame = 0;
      if (!track.current || !viewport.current) return;
      const top = header?.getBoundingClientRect().height ?? 64;
      track.current.style.setProperty("--intro-top", `${top}px`);
      const box = track.current.getBoundingClientRect();
      if (pinned) {
        const target = clamp((top - box.top) / Math.max(1, box.height - viewport.current.clientHeight));
        const dt = lastStamp ? (stamp - lastStamp) / 1000 : 1 / 60;
        lastStamp = stamp;
        eased = eased === null ? target : dampScroll(eased, target, dt);
        setProgress(eased);
        if (eased !== target) frame = requestAnimationFrame(update);
      } else {
        const items = Array.from(track.current.querySelectorAll<HTMLElement>(".intro-principles-steps li"));
        if (box.bottom > 0 && box.top < window.innerHeight && items.length) {
          const targetY = (window.innerHeight + top) / 2;
          const nearest = items.reduce((best, item, index) => {
            const distance = Math.abs(item.getBoundingClientRect().top + item.offsetHeight / 2 - targetY);
            return distance < best.distance ? { index, distance } : best;
          }, { index: 0, distance: Number.POSITIVE_INFINITY });
          setManualActive(nearest.index);
        }
        setFrames(items.map((item) => {
          const rect = item.getBoundingClientRect();
          return 0.8 + clamp((window.innerHeight * 0.85 - rect.top) / Math.max(1, rect.height * 0.8)) * 8.2;
        }));
      }
    };
    const schedule = () => {
      setHovered(null);
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(track.current);
    observer.observe(viewport.current);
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
  }, [pinned, reduced]);

  const phase = progress * 3;
  const current = Math.min(2, Math.floor(phase));
  const blend = current < 2 ? smooth(clamp((phase - current - 0.82) / 0.18)) : 0;
  const scrollWeights = principles.map((_, i) => i === current ? 1 - blend : i === current + 1 ? blend : 0);
  const active = hovered ?? (pinned ? (blend > 0.5 ? current + 1 : current) : manualActive);
  const weights = hovered !== null
    ? principles.map((_, i) => i === hovered ? 1 : 0)
    : pinned ? scrollWeights : principles.map((_, i) => i === manualActive ? 1 : 0);
  const choose = (index: number) => {
    if (!track.current || !viewport.current) return;
    if (!pinned) {
      setManualActive(index);
      return;
    }
    const top = parseFloat(getComputedStyle(viewport.current).top) || 64;
    const box = track.current.getBoundingClientRect();
    window.scrollTo({ top: scrollY + box.top - top + (box.height - viewport.current.clientHeight) * ((index + 0.4) / 3), behavior: "smooth" });
  };

  return (
    <section ref={track} id="intro" className="intro-principles bg-panel relative" data-pinned={pinned} aria-labelledby="intro-principles-title">
      {/* Smooth blend from previous section */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-graphite/60 via-graphite/20 to-transparent" aria-hidden="true" />
      {/* Smooth transition to next section */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-32 bg-gradient-to-b from-transparent to-graphite/40" aria-hidden="true" />
      <div ref={viewport} className="intro-principles-pin">
        <Container className="intro-principles-layout">
          <header className="intro-principles-heading">
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <h2 id="intro-principles-title" className="font-heading">{intro.title}</h2>
            <p>{intro.body}</p>
          </header>
          <ol className="intro-principles-steps" aria-label="Our principles" onPointerLeave={() => setHovered(null)}>
            {principles.map((item, index) => (
              <li key={item.title} data-active={active === index} aria-current={active === index ? "step" : undefined}>
                <h3><button type="button" onClick={() => choose(index)} onPointerEnter={() => setHovered(index)} onFocus={() => setHovered(index)} onBlur={() => setHovered(null)} aria-expanded={active === index} aria-controls={`intro-principle-${index}`}>
                  <span className="font-mono">0{index + 1}</span><span>{item.title}</span>
                </button></h3>
                <div id={`intro-principle-${index}`} className="intro-principles-reveal" style={{ gridTemplateRows: `${weights[index]}fr`, opacity: weights[index] }} aria-hidden={active !== index}>
                  <div><p>{item.body}</p></div>
                </div>
              </li>
            ))}
          </ol>
          <div className="intro-principles-visuals">
            {introScenes.map((scene, index) => <div key={principles[index].title} className="intro-principles-visual" aria-hidden={active !== index} style={{ opacity: weights[index], transform: `translateY(${(1 - weights[index]) * 12}px)` }}>
              <PrincipleVisual scene={scene} time={reduced ? 9 : pinned ? 0.8 + clamp((phase - index) / 0.82) * 8.2 : frames[index]} />
            </div>)}
          </div>
        </Container>
      </div>
    </section>
  );
}
