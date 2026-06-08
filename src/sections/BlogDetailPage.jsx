import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import BlogDetailHeroSection from "@/src/sections/Blogpages/BlogDetailHeroSection";
import BlogDetailContentSection from "@/src/sections/Blogpages/BlogDetailContentSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";
import "@/src/sections/Blogpages/BlogDetailLayout.css";

export default function BlogDetailPage({ post }) {
  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main blog-detail-page-main">
          <div className="blog-detail-stack">
            <BlogDetailHeroSection post={post} />
            <BlogDetailContentSection post={post} />
          </div>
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
