"use client";

import { useState } from "react";
import { ArrowUpRightIcon, FlaskConicalIcon, RocketIcon, UsersRoundIcon } from "lucide-react";
import { Eyebrow, Section } from "@/components/version2/site/Section";
import { aboutScenes } from "@/components/version2/clips/about";
import { aboutArdbergaiDetails, intro } from "@/lib/version2-content";
import { Spotlight } from "./Spotlight";
import "./Cards.css";

const icons = [FlaskConicalIcon, RocketIcon, UsersRoundIcon];

export function Intro() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Section id="intro" className="bg-panel">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-14">
        <div>
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{intro.title}</h2>
          <p className="mt-6 font-serif text-xl italic text-muted-foreground sm:text-2xl">{intro.body}</p>
        </div>
        <p className="border-l-2 border-lavender pl-5 text-base leading-relaxed text-muted-foreground">{aboutArdbergaiDetails.why}</p>
      </div>

      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {aboutArdbergaiDetails.proof.map((item, i) => {
          const Icon = icons[i];
          return (
            <li key={item.title} className="card-reveal flex">
              <button type="button" aria-haspopup="dialog" onClick={() => setOpen(i)} className="card-glow group flex w-full flex-col items-start rounded-3xl border border-line bg-elevated p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-lavender/15 text-lavender">
                  <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="mt-6 font-heading text-xl font-bold text-mist">{item.title}</span>
                <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</span>
                <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-lavender">
                  {aboutArdbergaiDetails.revealLabel}
                  <ArrowUpRightIcon className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <Spotlight
        label={aboutArdbergaiDetails.heading}
        index={open}
        onChange={setOpen}
        items={aboutArdbergaiDetails.proof.map((item, i) => ({
          tab: item.tab,
          title: item.title,
          lead: item.body,
          points: item.points,
          scene: aboutScenes[i],
        }))}
      />
    </Section>
  );
}
