"use client";

import { useEffect, useRef, useState } from "react";
import { aboutArdbergaiDetails, approach, intro } from "@/lib/version2-content";
import { Clip } from "@/components/version2/clips/Clip";
import { introScenes } from "@/components/version2/clips/intro-art";
import { approachScreens } from "@/components/version2/clips/screens/services";
import { useMedia } from "@/components/version2/sections/motion";
import { Container } from "@/components/version2/site/Container";
import { Eyebrow } from "@/components/version2/site/Section";

/** Scroll through paired explanations and inline demonstrations. */
export function CompanyStory({ kind }: { kind: "intro" | "approach" }) {
  const isIntro = kind === "intro";
  const items = isIntro ? aboutArdbergaiDetails.proof : approach.steps;
  const scenes = isIntro ? introScenes : approachScreens;
  const heading = isIntro ? intro : { ...approach, body: approach.lead };
  const pinned = useMedia("(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)");
  const track = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    const update = () => {
      const box = track.current?.getBoundingClientRect();
      if (!box) return;
      const room = box.height - (window.innerHeight - 64);
      const progress = Math.max(0, Math.min(1, (64 - box.top) / Math.max(1, room)));
      setActive(Math.min(items.length - 1, Math.floor(progress * items.length)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pinned, items.length]);

  const choose = (index: number) => {
    if (!track.current) return;
    const box = track.current.getBoundingClientRect();
    const room = box.height - (window.innerHeight - 64);
    window.scrollTo({ top: window.scrollY + box.top - 64 + room * ((index + 0.5) / items.length), behavior: "smooth" });
  };

  return (
    <section ref={track} id={kind} className={`company-story ${pinned ? "company-story-pinned" : ""} ${isIntro ? "bg-panel" : ""}`}>
      <div className="company-story-stage">
        <Container>
          <header className="company-story-heading">
            <Eyebrow>{heading.eyebrow}</Eyebrow>
            <h2>{heading.title}</h2>
            <p>{heading.body}</p>
          </header>
          {pinned ? (
            <div className={`company-story-pair ${isIntro ? "company-story-reverse" : ""}`}>
              <div className="company-story-copy">
                {items.map((item, index) => (
                  <div key={item.title} className="company-story-step" data-active={active === index}>
                    <h3><button type="button" onClick={() => choose(index)} aria-expanded={active === index}>
                      <span>0{index + 1}</span>{item.title}
                    </button></h3>
                    {active === index && <p key={index} className="company-story-description">{item.body}</p>}
                  </div>
                ))}
              </div>
              <div className="company-story-media" key={active}>
                <Clip scene={scenes[active]} />
              </div>
            </div>
          ) : (
            <div className="company-story-list">
              {items.map((item, index) => (
                <article key={item.title} className={`company-story-pair ${isIntro ? "company-story-reverse" : ""}`}>
                  <div className="company-story-copy">
                    <span className="font-mono text-sm text-gold">0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                  <div className="company-story-media"><Clip scene={scenes[index]} /></div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}
