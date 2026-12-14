import { HeroStory } from "@/components/version2/sections/HeroStory";
import { OfferShowcase } from "@/components/version2/sections/OfferShowcase";
import { Blog } from "@/components/version2/sections/Blog";
import { Industries } from "@/components/version2/sections/Industries";
import { Finale } from "@/components/version2/sections/Finale";
import { PageRail } from "@/components/version2/sections/PageRail";
import { IntroPrinciples } from "@/components/nano/IntroPrinciples";
import { ApproachShowcase } from "@/components/nano/ApproachShowcase";
import "@/components/version2/sections/HeroCore.css";

export function HomeSections() {
  return (
    <>
      <HeroStory orbit />
      <IntroPrinciples />
      <ApproachShowcase />
      <OfferShowcase />
      <Industries orbit gallery />
      <Blog />
      <Finale singleLine liquidLens />
      <PageRail />
    </>
  );
}
