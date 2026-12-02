import { About } from "@/components/version2/sections/About";
import { HeroCore } from "@/components/version2/sections/HeroCore";
import { Intro } from "@/components/version2/sections/Intro";
import { IntroShowcase } from "@/components/version2/sections/IntroShowcase";
import { Approach } from "@/components/version2/sections/Approach";
import { ApproachJourney } from "@/components/version2/sections/ApproachJourney";
import { Offer } from "@/components/version2/sections/Offer";
import { OfferRows } from "@/components/version2/sections/OfferRows";
import { Industries } from "@/components/version2/sections/Industries";
import { Faq } from "@/components/version2/sections/Faq";
import { Finale } from "@/components/version2/sections/Finale";
import { LetsBuild } from "@/components/version2/sections/LetsBuild";
import { PageRail } from "@/components/version2/sections/PageRail";

export function HomeSections({ orbit = false }: { orbit?: boolean }) {
  return (
    <>
      {/* `orbit` marks Palette3, which has its own hero, interactive sections and extras. */}
      {orbit ? <HeroCore /> : <About />}
      {orbit ? <IntroShowcase /> : <Intro />}
      {orbit ? <ApproachJourney /> : <Approach />}
      {orbit ? <OfferRows /> : <Offer />}
      <Industries orbit={orbit} />
      {orbit ? (
        <>
          <Faq />
          <Finale />
          <PageRail />
        </>
      ) : (
        <LetsBuild />
      )}
    </>
  );
}
