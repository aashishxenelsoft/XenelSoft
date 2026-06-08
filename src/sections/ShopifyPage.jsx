import "@/src/sections/SolutionsPages.css";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import WebDevHeroSection from "@/src/sections/WebDevpages/WebDevHeroSection";
import ShopifyFeaturesSection from "@/src/sections/Shopifypages/ShopifyFeaturesSection";
import ShopifyDevelopmentServicesSection from "@/src/sections/Shopifypages/ShopifyDevelopmentServicesSection";
import WebDevBuildTogetherSection from "@/src/sections/WebDevpages/WebDevBuildTogetherSection";
import WebDevWorkProudSection from "@/src/sections/WebDevpages/WebDevWorkProudSection";
import ShopifyDifferenceSection from "@/src/sections/Shopifypages/ShopifyDifferenceSection";
import ShopifyExperienceSection from "@/src/sections/Shopifypages/ShopifyExperienceSection";
import ShopifyTrustedPartnerSection from "@/src/sections/Shopifypages/ShopifyTrustedPartnerSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";

export default function ShopifyPage() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main webdev-page-main">
          <WebDevHeroSection variant="shopify" />
          <ShopifyFeaturesSection />
          <ShopifyDevelopmentServicesSection />
          <WebDevBuildTogetherSection variant="dark" />
          <ShopifyDifferenceSection />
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
