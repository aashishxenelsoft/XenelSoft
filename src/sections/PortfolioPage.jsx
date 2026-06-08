import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import PortfolioHeroSection from "@/src/sections/Portfoliopages/PortfolioHeroSection";
import PortfolioShowcaseSection from "@/src/sections/Portfoliopages/PortfolioShowcaseSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main portfolio-page-main">
          <PortfolioHeroSection />
          <PortfolioShowcaseSection />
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
