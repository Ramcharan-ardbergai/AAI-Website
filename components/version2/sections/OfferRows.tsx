"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import { Eyebrow, Section } from "@/components/version2/site/Section";
import { offer, palette3OfferDetails, spotlight } from "@/lib/version2-content";
import { offerScreens } from "@/components/version2/clips/screens/services";
import { Spotlight } from "./Spotlight";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender";

/** Palette3 "What we offer": three editorial rows, set in type and thin rules. */
export function OfferRows() {
  const [opened, setOpened] = useState<number | null>(null);

  return (
    <Section id="offer" tone="dark" className="relative">
      {/* Smooth blend from previous section */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-graphite/70 via-graphite/30 to-transparent" aria-hidden="true" />
      <Eyebrow>{offer.eyebrow}</Eyebrow>
      <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-mist sm:text-5xl">{offer.title}</h2>

      <ol className="mt-14 border-b border-line">
        {offer.items.map(({ title, body }, i) => {
          const { tab, tease, provide, bestFor } = palette3OfferDetails[i];
          return (
            <li key={title} className="group relative grid gap-6 border-t border-line py-10 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:py-14">
              <span className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-lavender transition-transform duration-500 group-focus-within:scale-x-100 group-hover:scale-x-100" aria-hidden="true" />
              <span className="font-mono text-sm text-gold">0{i + 1}</span>
              <div>
                <h3 className="font-heading text-2xl font-semibold tracking-tight text-mist sm:text-3xl">{title}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">{body} {tease}</p>
                <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
                  <a href="#contact" data-contact-help={title.replace(/\.$/, "")} className={`inline-flex items-center gap-2 text-lavender hover:underline ${focusRing}`}>
                    Talk about this <ArrowUpRightIcon className="size-4" aria-hidden="true" />
                  </a>
                  <button type="button" aria-haspopup="dialog" aria-label={`${spotlight.watch}: ${tab}`} onClick={() => setOpened(i)} className={`text-muted-foreground hover:text-mist ${focusRing}`}>
                    {spotlight.watch}
                  </button>
                </div>
              </div>
              <div>
                <ul className="divide-y divide-line/60 text-sm leading-relaxed text-mist">
                  {provide.map((point) => (
                    <li key={point} className="py-3 first:pt-0">{point}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{bestFor}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <Spotlight
        label={offer.eyebrow}
        index={opened}
        onChange={setOpened}
        items={offer.items.map(({ title, body }, i) => ({
          tab: palette3OfferDetails[i].tab,
          title,
          lead: body,
          points: palette3OfferDetails[i].provide,
          note: palette3OfferDetails[i].bestFor,
          scene: offerScreens[i],
          contact: { help: title.replace(/\.$/, "") },
        }))}
      />
    </Section>
  );
}
