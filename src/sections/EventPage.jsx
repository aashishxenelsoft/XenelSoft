"use client";

import { useState } from "react";
import Image from "next/image";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import ParallaxProviderClient from "@/src/components/ParallaxProviderClient";
import EventHeroSection from "@/src/sections/Eventpages/EventHeroSection";
import FAQSection from "@/src/sections/Homepages/FAQSection";
import WorldwidePresenceSection from "@/src/sections/Homepages/WorldwidePresenceSection";
import GetInTouchSection from "@/src/sections/Homepages/GetInTouchSection";
import JoinUsSection from "@/src/sections/Homepages/JoinUsSection";
import FutureLaunchSection from "@/src/sections/Homepages/FutureLaunchSection";
import event2 from "@/src/assets/homepage/event2.png";
import first from "@/src/assets/homepage/first.png";
import second from "@/src/assets/homepage/second.png";
import "@/src/sections/Eventpages/EventHeroSection.css";

export default function EventPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <Header />
      <ParallaxProviderClient>
        <main className="landing-main event-page-main">
          <EventHeroSection />

          <section className="event-image-showcase-section" aria-label="Event Showcase">
            <div className="event-image-wrapper">
              <Image
                src={event2}
                alt="XenelSoft Events and Conferences Showcase"
                className="event-showcase-img"
                placeholder="blur"
                priority
              />
            </div>
          </section>

          <section className="event-dark-section">
            <div className="event-dark-container">
              <div className="event-dark-buttons">
                <button
                  className={`event-dark-btn ${activeTab === 0 ? "active" : ""}`}
                  onClick={() => setActiveTab(0)}
                >
                  Business Show Asia 2024
                </button>
                <button
                  className={`event-dark-btn ${activeTab === 1 ? "active" : ""}`}
                  onClick={() => setActiveTab(1)}
                >
                  DMEXCO Asia 2025
                </button>
              </div>

              <div className="event-slider-outer">
                <div
                  className="event-slider-inner"
                  style={{ transform: `translateX(-${activeTab * 50}%)` }}
                >
                  {/* Slide 1: Business Show Asia 2024 */}
                  <div className="event-slide">
                    <div className="event-slide-media">
                      <Image
                        src={first}
                        alt="Business Show Asia 2024 Team"
                        className="event-slide-img"
                      />
                    </div>
                    <div className="event-slide-content">
                      <p>
                        Being one of the Top IT companies, we attended Business Show Asia tech event in SINGAPORE the year 2024. With determination, we became a well known face of this global event. Along with presenting the core web and app development services, our team showcased other proficient solutions such as E-commerce Marketing Solutions, Digital Marketing, Social Media Optimization, App Store Optimization, Paid Marketing Solutions as well.
                      </p>
                      <p>
                        Through interactive workshops and live demonstrations of our cutting-edge technological solutions, we captivated audiences and demonstrated how our solutions tackle actual business problems while highlighting innovation and collaboration.
                      </p>
                    </div>
                  </div>
                  
                  {/* Slide 2: DMEXCO Asia 2025 */}
                  <div className="event-slide">
                    <div className="event-slide-media">
                      <Image
                        src={second}
                        alt="DMEXCO Asia 2025 Team"
                        className="event-slide-img"
                      />
                    </div>
                    <div className="event-slide-content">
                      <p>
                        DMEXCO Asia is a premier digital economy and marketing technology event that brings together leaders from marketing, eCommerce, media, data, and technology to shape the future of digital business in the Asia-Pacific region. As the Asian expansion of the globally recognized DMEXCO brand, it serves as a high-impact platform for thought leadership, innovation, and collaboration, featuring industry experts, solution providers, and decision-makers discussing trends like digital transformation, customer experience, AI, and the evolving commerce landscape.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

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
