import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import HeroSection from "@/src/sections/Homepages/HeroSection";
import BusinessTransformationSolutions from "@/src/sections/Homepages/BusinessTransformationSolutions";
import TransformingIdeas from "@/src/sections/Homepages/TransformingIdeas";
import PowerNextGen from "@/src/sections/Homepages/PowerNextGen";
import GamePlayer from "@/src/sections/Homepages/GamePlayer";
import TransformingIndustries from "@/src/sections/Homepages/TransformingIndustries";
import XSBannerSection from "@/src/sections/Homepages/XSBannerSection";
import MobileApps from "@/src/sections/Homepages/MobileApps";
import BuildLabelApps from "@/src/sections/Homepages/BuildLabelApps";
import TechnologyStackSection from "@/src/sections/Homepages/TechnologyStackSection";
import TailoredServicesSection from "@/src/sections/Homepages/TailoredServicesSection";
import WorkShowcaseOrbitSection from "@/src/sections/Homepages/WorkShowcaseOrbitSection";
import ExploreInsightsSection from "@/src/sections/Homepages/ExploreInsightsSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";

export default function Pages() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main">
          <HeroSection />
          <BusinessTransformationSolutions />
          <TransformingIdeas />
          <MobileApps />
          <BuildLabelApps />
          <PowerNextGen />
          <GamePlayer />
          <TransformingIndustries />
          <XSBannerSection />
          <TechnologyStackSection />
          <TailoredServicesSection />
          <WorkShowcaseOrbitSection />
          <ExploreInsightsSection />
          <FAQSection />
          <WorldwidePresenceSection />
          <GetInTouchSection />
          <JoinUsSection />
          <FutureLaunchSection />
        </main>
        <Footer />
      </ParallaxProviderClient>
    </>
  );
}
