"use client";

import { useState } from "react";
import { Eyebrow, Section } from "@/components/version2/site/Section";
import { Clip } from "@/components/version2/clips/Clip";
import { introScenes } from "@/components/version2/clips/intro-art";
import { loop } from "@/components/version2/clips/kit";
import { aboutArdbergaiDetails, intro } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { Lit } from "./Intro";
import "./Cards.css";
import "./IntroShowcase.css";

const { proof, why } = aboutArdbergaiDetails;

/**
 * Palette3 introduction: the three strengths sit beside one large animated scene
 * that demonstrates the selected one. They take turns until the visitor chooses.
 */
export function IntroShowcase() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);

  return (
    <Section id="intro" className="relative isolate overflow-hidden bg-panel">
      <div className="pointer-events-none absolute -right-40 top-1/3 -z-10 size-[44rem] rounded-full bg-lavender/10 blur-[130px]" aria-hidden="true" />
      <Eyebrow>{intro.eyebrow}</Eyebrow>
      <h2 className="mt-5 max-w-5xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
        <Lit text={intro.title} />
      </h2>
      <div className="mt-8 grid gap-6 border-t border-line pt-8 lg:grid-cols-2 lg:gap-16">
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          <Lit text={intro.body} from={intro.title.split(" ").length} />
        </p>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">{why}</p>
      </div>

      <div className="mt-14 grid items-start gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-12">
        <ul>
          {proof.map((item, i) => {
            const on = i === active;
            return (
              <li key={item.title} className="relative border-t border-line">
                {/* Fills while the screen plays, then moves on to the next strength. */}
                {on && <span className={cn("absolute inset-x-0 -top-px h-0.5 origin-left bg-lavender", !picked && "intro-progress")} style={{ animationDuration: `${loop}s` }} onAnimationEnd={() => setActive((i + 1) % proof.length)} aria-hidden="true" />}
                <button type="button" aria-expanded={on} onClick={() => { setActive(i); setPicked(true); }} className="flex w-full items-baseline gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
                  <span className="font-mono text-xs text-gold">0{i + 1}</span>
                  <span className={cn("font-heading text-xl font-semibold tracking-tight transition-colors sm:text-2xl", on ? "text-mist" : "text-muted-foreground hover:text-mist")}>{item.title}</span>
                </button>
                {on && (
                  <div className="pb-6 pl-8 animate-in fade-in duration-500">
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-mist">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Clicking the screen pauses it, so the turn-taking stops as well. */}
        <div onClick={() => setPicked(true)} className="rounded-3xl border border-lavender/30 p-2 shadow-[0_40px_120px_-50px_var(--lavender)] lg:sticky lg:top-24">
          <Clip key={active} scene={introScenes[active]} />
        </div>
      </div>
    </Section>
  );
}
