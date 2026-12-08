"use client";

import { useEffect, useRef, useState } from "react";
import { approach } from "@/lib/version2-content";

/**
 * Horizontal scroll animation: as user scrolls down, the steps move horizontally
 * from left to right like a carousel.
 */
export function ApproachScene() {
  const ref = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate scroll progress: 0 when section enters viewport, 1 when it leaves
      const progress = Math.min(1, Math.max(0, (-rect.top) / (rect.height - viewportHeight)));
      setScrollProgress(progress);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Determine which step to highlight based on scroll progress
  const step = scrollProgress < 0.33 ? 0 : scrollProgress < 0.66 ? 1 : 2;
  const scattered = scrollProgress < 0.3;

  return (
    <section id="approach" ref={ref} className="nano-approach">
      <div className="nano-approach-pin">
        <div className="nano-wrap nano-approach-grid">
          <div>
            <p className="nano-label">{approach.eyebrow}</p>
            <h2 className="nano-h2">{approach.title}</h2>
            <ol className="nano-steps" style={{ transform: `translateX(${scrollProgress * -100}px)` }}>
              {approach.steps.map(({ title, body }, i) => (
                <li key={title} className="nano-step" data-active={i === step || undefined}>
                  <span className="nano-step-bar" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div data-swarm="clusters" className="nano-approach-stage">
            {approach.cluster.map((label, i) => (
              <span
                key={label}
                data-swarm-anchor={`c${i}`}
                className={`nano-cluster nano-cluster-${i}`}
                data-hidden={!scattered || undefined}
              >
                {label}
              </span>
            ))}
            <div className="nano-outcome" data-visible={scrollProgress > 0.8 || undefined}>
              <p className="nano-label">Unified system</p>
              <p className="nano-outcome-title">One connected intelligence.</p>
              <p className="nano-outcome-body">Clear signals. Useful decisions.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
