"use client";

import Link from "next/link";
import Button from "@/src/components/button";
import "./EventHeroSection.css";

export default function EventHeroSection() {
  return (
    <section className="event-hero-section" aria-labelledby="event-hero-heading">
      <div className="event-hero-media" aria-hidden="true">
        <video
          src="/api/events-bg-video"
          className="event-hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
        <div className="event-hero-inset-shadow" />
      </div>
      <div className="event-hero-container">
        <nav className="event-hero-breadcrumb" aria-label="Breadcrumb">
          <Link href="/" className="event-hero-breadcrumb-link">
            Home
          </Link>
          <span className="event-hero-breadcrumb-separator" aria-hidden="true">
            &gt;
          </span>
          <span className="event-hero-breadcrumb-current">Events</span>
        </nav>

        <div className="event-hero-content">
          <h1 id="event-hero-heading" className="event-hero-title">
            <span className="event-hero-title-first">Events &amp;</span>
            <span className="event-hero-title-second">Conferences</span>
          </h1>
          <p className="event-hero-description">
            XenelSoft Technologies actively participates in global events and conferences to
            connect with businesses, tech leaders, and experts worldwide, fostering meaningful
            collaborations.
          </p>
          <div className="event-hero-cta">
            <Button text="Start with XenelSoft" href="/contact-us" />
          </div>
        </div>
      </div>
    </section>
  );
}
