import { HomeBrandsSection } from "@/features/brands";
import { HomeCategoriesSection } from "@/features/categories";
import { HomeProductsSection } from "@/features/products";
import { AboutSection } from "./AboutSection";
import { FaqSection } from "./FaqSection";
import { HeroSection } from "./HeroSection";
import { QuoteBannerSection } from "./QuoteBannerSection";
import { ServicesSection } from "./ServicesSection";
import { SourcingProcessSection } from "./SourcingProcessSection";
import { TrustedReviewsSection } from "./TrustedReviewsSection";
import { WhyChooseSection } from "./WhyChooseSection";

export function HomePageView() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SourcingProcessSection />
      <HomeCategoriesSection />
      <HomeBrandsSection />
      <HomeProductsSection />
      <WhyChooseSection />
      <TrustedReviewsSection />
      <ServicesSection />
      <QuoteBannerSection />
      <FaqSection />
    </>
  );
}
