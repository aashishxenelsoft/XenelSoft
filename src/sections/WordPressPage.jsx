import "@/src/sections/SolutionsPages.css";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import WebDevHeroSection from "@/src/sections/WebDevpages/WebDevHeroSection";
import WordPressAdvantagesSection from "@/src/sections/WordPresspages/WordPressAdvantagesSection";
import WordPressStepsSection from "@/src/sections/WordPresspages/WordPressStepsSection";
import WebDevBuildTogetherSection from "@/src/sections/WebDevpages/WebDevBuildTogetherSection";
import WordPressDifferenceSection from "@/src/sections/WordPresspages/WordPressDifferenceSection";
import WebDevWorkProudSection from "@/src/sections/WebDevpages/WebDevWorkProudSection";
import ShopifyExperienceSection from "@/src/sections/Shopifypages/ShopifyExperienceSection";
import ShopifyTrustedPartnerSection from "@/src/sections/Shopifypages/ShopifyTrustedPartnerSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";

export default function WordPressPage() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main webdev-page-main">
          <WebDevHeroSection variant="wordpress" />
          <WordPressAdvantagesSection />
          <WordPressStepsSection />
          <WebDevBuildTogetherSection variant="dark" />
          <WordPressDifferenceSection />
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
