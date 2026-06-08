import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import BlogHeroSection from "@/src/sections/Blogpages/BlogHeroSection";
import BlogListSection from "@/src/sections/Blogpages/BlogListSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";

export default function BlogPage() {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main blog-page-main">
          <BlogHeroSection />
          <BlogListSection />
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
