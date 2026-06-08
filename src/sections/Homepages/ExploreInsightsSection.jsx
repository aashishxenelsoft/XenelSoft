"use client";

import Image from "next/image";
import Link from "next/link";
import "./ExploreInsightsSection.css";
import insight1 from "@/src/assets/homepage/insight1.png";
import insight2 from "@/src/assets/homepage/insight2.png";
import insight3 from "@/src/assets/homepage/insight3.png";

const insightCards = [
  {
    id: "search-ai",
    image: insight1,
    title: "How Do Search Engines, ChatGPT, and AI Search Actually Work?",
    category: "Artificial Intelligence",
    watermark: null,
  },
  {
    id: "app-trends",
    image: insight2,
    title: "Top App Development Trends in 2025 That Every Business Should Know",
    category: "App Development",
    watermark: "Know App Development Trends for Businesses in 2025",
  },
  {
    id: "amazon-ads",
    image: insight3,
    title: "Amazon's Departure from Google Ads: Strategic Shift or Power Play?",
    category: "Digital Marketing Agency",
    watermark: null,
  },
];

export default function ExploreInsightsSection() {
  return (
    <section className="explore-insights-section" aria-labelledby="explore-insights-heading">
      <div className="explore-insights-container">
        <header className="explore-insights-header">
          <h2 id="explore-insights-heading" className="explore-insights-title">
            <span className="explore-insights-title-soft">Explore Our</span>{" "}
            <span className="explore-insights-title-strong">Insights</span>
          </h2>
          <Link href="#" className="explore-insights-view-all">
            View All
          </Link>
        </header>

        <div className="explore-insights-grid">
          {insightCards.map((card) => (
            <article key={card.id} className="explore-insight-card">
              <div className="explore-insight-card-media">
                <Image
                  src={card.image}
                  alt=""
                  fill
                  className="explore-insight-card-img"
                  sizes="(max-width: 900px) 100vw, 33vw"
                  priority={false}
                />
                <div className="explore-insight-card-gradient" aria-hidden />
              </div>

              <div className="explore-insight-card-body">
                {card.watermark ? (
                  <p className="explore-insight-watermark" aria-hidden>
                    {card.watermark}
                  </p>
                ) : null}
                <div className="explore-insight-card-text">
                  <h3 className="explore-insight-card-heading">{card.title}</h3>
                  <p className="explore-insight-card-sub">{card.category}</p>
                </div>
              </div>

              <Link href="#" className="explore-insight-read">
                Read
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
