import "@/src/sections/SolutionsPages.css";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import WebDevHeroSection from "@/src/sections/WebDevpages/WebDevHeroSection";
import MagentoBenefitsSection from "@/src/sections/Magentopages/MagentoBenefitsSection";
import MagentoDevelopmentServicesSection from "@/src/sections/Magentopages/MagentoDevelopmentServicesSection";
import WebDevBuildTogetherSection from "@/src/sections/WebDevpages/WebDevBuildTogetherSection";
import MagentoWideRangeSection from "@/src/sections/Magentopages/MagentoWideRangeSection";
import WebDevWorkProudSection from "@/src/sections/WebDevpages/WebDevWorkProudSection";
import ShopifyExperienceSection from "@/src/sections/Shopifypages/ShopifyExperienceSection";
import ShopifyTrustedPartnerSection from "@/src/sections/Shopifypages/ShopifyTrustedPartnerSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";

export default function MagentoPage() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main webdev-page-main">
          <WebDevHeroSection variant="magento" />
          <MagentoBenefitsSection />
          <MagentoDevelopmentServicesSection />
          <WebDevBuildTogetherSection variant="dark" />
          <MagentoWideRangeSection />
          <WebDevWorkProudSection />
          <ShopifyExperienceSection />
          <ShopifyTrustedPartnerSection />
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
