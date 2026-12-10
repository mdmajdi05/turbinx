import { CatalogEditorialFaqSection } from "@/components/common/CatalogEditorialFaqSection";
import { ABOUT_EDITORIAL_FAQ } from "@/data/catalogSeo";
import { AboutHeroSection } from "./AboutHeroSection";
import { ResultsSection } from "./ResultsSection";
import { WhatWeStandForSection } from "./WhatWeStandForSection";
import { WhoWeAreSection } from "./WhoWeAreSection";
import { WhyOperatorsChooseUsSection } from "./WhyOperatorsChooseUsSection";

export function AboutPageView() {
  return (
    <div className="bg-page">
      <AboutHeroSection />
      <WhoWeAreSection />
      <WhatWeStandForSection />
      <WhyOperatorsChooseUsSection />
      <ResultsSection />
      <CatalogEditorialFaqSection data={ABOUT_EDITORIAL_FAQ} />
    </div>
  );
}
