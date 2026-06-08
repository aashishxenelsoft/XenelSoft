import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import AboutHeroSection from "@/src/sections/Aboutpages/AboutHeroSection";
import AboutMissionVisionSection from "@/src/sections/Aboutpages/AboutMissionVisionSection";
import AboutInnovationSection from "@/src/sections/Aboutpages/AboutInnovationSection";
import AboutLifeSection from "@/src/sections/Aboutpages/AboutLifeSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";

export default function AboutPage() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main about-page-main">
          <AboutHeroSection />
          <AboutMissionVisionSection />
          <AboutInnovationSection />
          <AboutLifeSection />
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
