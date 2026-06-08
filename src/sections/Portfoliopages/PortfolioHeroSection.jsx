"use client";

import { useState } from "react";
import Link from "next/link";
import "./PortfolioHeroSection.css";

const INDUSTRY_FILTERS = [
  "All",
  "Food Tech",
  "E-commerce and Retail",
  "Healthcare",
  "FinTech",
  "Social Media",
  "EdTech",
  "Mobility",
  "Real Estate",
];

const SERVICE_FILTERS = [
  "All",
  "Mobile App Development",
  "Web Development",
  "UI/UX",
  "Artificial Intelligence",
  "Cloud and DevOps",
  "Blockchain",
  "IoT",
];

export default function PortfolioHeroSection() {
  const [activeTab, setActiveTab] = useState("industries");
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = activeTab === "industries" ? INDUSTRY_FILTERS : SERVICE_FILTERS;

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setActiveFilter("All");
  };

  return (
    <section className="portfolio-hero-section" aria-labelledby="portfolio-hero-heading">
      <div className="portfolio-hero-media" aria-hidden="true">
        <video
          src="/api/portfolio-bg-video"
          className="portfolio-hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
        <div className="portfolio-hero-overlay" />
      </div>

      <div className="portfolio-hero-container">
        <nav className="portfolio-hero-breadcrumb" aria-label="Breadcrumb">
          <Link href="/" className="portfolio-hero-breadcrumb-link">
            Home
          </Link>
          <span className="portfolio-hero-breadcrumb-separator" aria-hidden="true">
            &gt;
          </span>
          <span className="portfolio-hero-breadcrumb-current">Portfolio</span>
        </nav>

        <div className="portfolio-hero-content">
          <h1 id="portfolio-hero-heading" className="portfolio-hero-title">
            <span className="portfolio-hero-title-accent">Innovative.</span>{" "}
            <span className="portfolio-hero-title-plain">Scalable. Reliable.</span>
          </h1>
          <p className="portfolio-hero-description">
            Delivering Future-Ready Digital Solutions That Grow With Your Business And Drive
            Measurable Impact.
          </p>
        </div>

        <div className="portfolio-hero-filters">
          <div className="portfolio-hero-tabs" role="tablist" aria-label="Portfolio categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "industries"}
              className={`portfolio-hero-tab${activeTab === "industries" ? " active" : ""}`}
              onClick={() => handleTabChange("industries")}
            >
              Industries
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "services"}
              className={`portfolio-hero-tab${activeTab === "services" ? " active" : ""}`}
              onClick={() => handleTabChange("services")}
            >
              Services
            </button>
          </div>

          <div className="portfolio-hero-chip-row" role="group" aria-label="Portfolio filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`portfolio-hero-chip${activeFilter === filter ? " active" : ""}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
