import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import WebDevHeroSection from "@/src/sections/WebDevpages/WebDevHeroSection";
import WebDevHowWeWorkSection from "@/src/sections/WebDevpages/WebDevHowWeWorkSection";
import WebDevElevateSection from "@/src/sections/WebDevpages/WebDevElevateSection";
import WebDevBuildTogetherSection from "@/src/sections/WebDevpages/WebDevBuildTogetherSection";
import WebDevWorkProudSection from "@/src/sections/WebDevpages/WebDevWorkProudSection";
import WebDevAgencySection from "@/src/sections/WebDevpages/WebDevAgencySection";
import WebDevExpertiseSection from "@/src/sections/WebDevpages/WebDevExpertiseSection";
import WebDevRightChoiceSection from "@/src/sections/WebDevpages/WebDevRightChoiceSection";
import WebDevRelatedServicesSection from "@/src/sections/WebDevpages/WebDevRelatedServicesSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";

export default function WebDevPage() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main webdev-page-main">
          <WebDevHeroSection />
          <WebDevHowWeWorkSection />
          <WebDevElevateSection />
          <WebDevBuildTogetherSection />
          <WebDevWorkProudSection />
          <WebDevAgencySection />
          <WebDevExpertiseSection />
          <WebDevRightChoiceSection />
          <WebDevRelatedServicesSection />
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
