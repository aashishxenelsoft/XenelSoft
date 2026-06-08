import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";

export default function ContactPage() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main contact-page-main">
          <GetInTouchSection />
          <FAQSection />
          <WorldwidePresenceSection />
          <JoinUsSection />
          <FutureLaunchSection />
        </main>
        <Footer />
      </ParallaxProviderClient>
    </>
  );
}
