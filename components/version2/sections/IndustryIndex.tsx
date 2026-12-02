"use client";

import { useEffect, useState } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { industries, industryAnchor, palette3IndustryDetails, spotlight } from "@/lib/version2-content";
import { cn } from "@/lib/utils";
import { industryScreens } from "@/components/version2/clips/screens/industries";
import { Spotlight } from "./Spotlight";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender";

/** Palette3 industries: an index of names, with the chosen one set out beside it. */
export function IndustryIndex() {
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState<number | null>(null);
  const { title, body, signals } = industries.items[active];
  const { tease, provide, outcome } = palette3IndustryDetails[active];

  // Header menu links point at #industry-…: select that industry. Router links
  // don't fire "hashchange", so clicks on those anchors are watched as well.
  useEffect(() => {
    const select = (hash: string) => {
      const index = industries.items.findIndex((item) => `#${industryAnchor(item.title)}` === hash);
      if (index >= 0) setActive(index);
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
    <div className="relative mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
      {industries.items.map((item) => (
        <span key={item.title} id={industryAnchor(item.title)} className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      ))}

      <ul className="border-b border-line">
        {industries.items.map((item, i) => (
          <li key={item.title} className="border-t border-line">
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)} className={cn("flex w-full items-center justify-between gap-4 py-4 text-left font-heading text-xl font-semibold tracking-tight transition-colors sm:text-2xl", focusRing, i === active ? "text-mist" : "text-muted-foreground hover:text-mist")}>
              {item.title}
              <span className={cn("h-px shrink-0 bg-lavender transition-[width] duration-300", i === active ? "w-12" : "w-0")} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      {/* Stays beside the list on wide screens; sits below it on narrow ones. */}
      <div aria-live="polite" className="min-w-0 self-start lg:sticky lg:top-24">
        <div key={active} className="animate-in fade-in duration-300">
          <h3 className="font-heading text-3xl font-bold tracking-tight text-mist sm:text-4xl">{title}</h3>
          <p className="mt-4 text-lg leading-relaxed text-mist">{tease}</p>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{body}</p>

          <dl className="mt-8 divide-y divide-line border-y border-line text-sm leading-relaxed">
            <div className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]">
              <dt className="text-gold">Signals we connect</dt>
              <dd className="text-mist">{signals.join(", ")}</dd>
            </div>
            <div className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]">
              <dt className="text-gold">What we build</dt>
              <dd className="text-mist">
                <ul className="space-y-1">
                  {provide.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{outcome}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
          <a href="#contact" data-contact-industry={title} className={`inline-flex items-center gap-2 text-lavender hover:underline ${focusRing}`}>
            Discuss this industry <ArrowUpRightIcon className="size-4" aria-hidden="true" />
          </a>
          <button type="button" aria-haspopup="dialog" onClick={() => setOpened(active)} className={`text-muted-foreground hover:text-mist ${focusRing}`}>
            {spotlight.watch}
          </button>
        </div>
      </div>

      <Spotlight
        label={industries.eyebrow}
        index={opened}
        onChange={(index) => {
          setOpened(index);
          if (index !== null) setActive(index);
        }}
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
    </div>
  );
}
