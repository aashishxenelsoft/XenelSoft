"use client";

import Image from "next/image";
import aiSpark from "@/src/assets/homepage/Ai.png";
import hoverCard1 from "@/src/assets/homepage/hoverCard1.png";
import hoverCard2 from "@/src/assets/homepage/hoverCard2.png";
import hoverCard3 from "@/src/assets/homepage/hoverCard3.png";
import cardIcon1 from "@/src/assets/homepage/transformingIdeasCardd1.png";
import cardIcon2 from "@/src/assets/homepage/transformingIdeasCardd2.png";
import cardIcon3 from "@/src/assets/homepage/transformingIdeasCardd3.png";
import "./TransformingIdeas.css";

const ideaCards = [
    {
      tag: "ENGAGEMENT",
      title: "AI Assistants",
      description:
        "Empower your teams with autonomous agents capable of content generation, customer support, and seamless task automation.",
      icon: cardIcon1,
      image: hoverCard1,
    },
    {
      tag: "ENTERPRISE",
      title: "Document Processing",
      description:
        "Automate smart handling of unstructured data and fine-tune language models specifically for your internal knowledge base.",
      icon: cardIcon2,
      image: hoverCard2,
    },
    {
      tag: "STRATEGY",
      title: "Predictive Analytics",
      description:
        "Unlock deep data-driven insights and market forecasting with custom AI algorithms that learn from your historical trends.",
      icon: cardIcon3,
      image: hoverCard3,
    },
];

export default function TransformingIdeas() {
  return (
    <section
      aria-label="Transforming ideas"
      className="transforming-ideas-section landing-section-height landing-sticky-desktop landing-parallax-front"
    >
        <div className="transforming-ideas-container">
          <p className="transforming-ideas-subtitle">
            Transforming Ideas Into Smarter Solutions
          </p>
          <h2 className="transforming-ideas-title">
            With Generative AI
            <Image
              src={aiSpark}
              alt=""
              className="ai-spark-icon"
              loading="lazy"
              decoding="async"
              sizes="16px"
            />
          </h2>

          <div className="transforming-ideas-grid">
            {ideaCards.map((card) => (
              <article key={card.title} className="transforming-idea-card">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="transforming-idea-bg-image"
                  loading="lazy"
                  decoding="async"
                  placeholder="blur"
                  quality={80}
                />
                <div className="transforming-idea-bg-overlay" />
                <div className="transforming-idea-bg-overlay-hover" />

                <Image
                  src={card.icon}
                  alt={card.title}
                  className="transforming-idea-icon"
                  loading="lazy"
                  decoding="async"
                  sizes="80px"
                />
                <div className="transforming-idea-content">
                  <h3 className="transforming-idea-title">{card.title}</h3>
                  <p className="transforming-idea-description">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
  );
}
