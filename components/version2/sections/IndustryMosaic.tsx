"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { industries, industryAnchor, palette3IndustryDetails, spotlight } from "@/lib/version2-content";
import { industryScreens } from "@/components/version2/clips/screens/industries";
import { cn } from "@/lib/utils";
import { industryArt } from "./industry-art";
import { follow, rest } from "./motion";
import { Spotlight } from "./Spotlight";
import "./Cards.css";
import "./IndustryMosaic.css";

/** Tile widths on the six-column grid: rows of 4+2, 2+2+2, 2+4 and 3+3. */
const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"];

/** Palette3 industries: a mosaic of moving artworks, each opening its live screen. */
export function IndustryMosaic() {
  const [linked, setLinked] = useState<number | null>(null);
  const [opened, setOpened] = useState<number | null>(null);

  // Header menu links point at #industry-…: mark that tile. Router links don't
  // fire "hashchange", so clicks on those anchors are watched as well.
  useEffect(() => {
    const select = (hash: string) => {
      const index = industries.items.findIndex((item) => `#${industryAnchor(item.title)}` === hash);
      if (index >= 0) setLinked(index);
    };
    const onHash = () => select(window.location.hash);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href*='#']");
      if (link instanceof HTMLAnchorElement) select(link.hash);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {industries.items.map((item, i) => {
          const Art = industryArt[i];
          return (
            <li key={item.title} id={industryAnchor(item.title)} className={cn("card-reveal flex scroll-mt-24", spans[i], i === 8 && "sm:col-span-2")}>
              <button type="button" aria-haspopup="dialog" onClick={() => setOpened(i)} onPointerMove={follow} onPointerLeave={rest} className={cn("industry-tile card-glow group relative flex w-full flex-col overflow-hidden rounded-3xl border bg-elevated text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender", linked === i ? "border-lavender" : "border-line")}>
                <svg viewBox="0 0 200 120" className="block h-48 w-full p-3 opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-100" fill="none" strokeWidth="1.5" aria-hidden="true">
                  <Art />
                </svg>
                <span className="flex w-full flex-1 flex-col p-6">
                  <span className="font-heading text-2xl font-bold tracking-tight text-mist">{item.title}</span>
                  <span className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{palette3IndustryDetails[i].tease}</span>
                  <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-lavender">
                    {spotlight.watch} <ArrowUpRightIcon className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                  </span>
                </span>
                <span className="card-spot" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      <Spotlight
        label={industries.eyebrow}
        index={opened}
        onChange={setOpened}
        items={industries.items.map((item, i) => ({
          tab: item.title,
          title: item.title,
          lead: item.body,
          points: palette3IndustryDetails[i].provide,
          note: palette3IndustryDetails[i].outcome,
          scene: industryScreens[i],
          contact: { industry: item.title },
        }))}
      />
    </>
  );
}
