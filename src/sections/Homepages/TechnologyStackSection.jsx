"use client";

import { useState } from "react";
import Image from "next/image";
import technologyStackImage from "@/src/assets/homepage/technologystack.png";
import "./TechnologyStackSection.css";

const stackCategories = [
  "Frontend",
  "Backend",
  "Mobile Apps",
  "Cloud & Devops",
  "Databases",
];

export default function TechnologyStackSection() {
  const [activeCategory, setActiveCategory] = useState("Frontend");

  return (
    <section
      className="technology-stack-section landing-section-height relative z-12"
      aria-label="Technology stack"
    >
      <div className="technology-stack-container">
        <div className="technology-stack-heading">
          <p className="technology-stack-subtitle">Future Ready</p>
          <h2 className="technology-stack-title">Technology Stack</h2>
        </div>

        <div className="technology-stack-body">
          <div className="technology-stack-sidebar">
            {stackCategories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  className={`technology-stack-tab ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                >
                  <span className="technology-stack-tab-arrow">{">"}</span>
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          <Image
            src={technologyStackImage}
            alt="Technology stack logos"
            className="technology-stack-image"
            loading="lazy"
            decoding="async"
            sizes="(max-width: 1024px) 100vw, 760px"
          />
        </div>
      </div>
    </section>
  );
}
