"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import workBackground from "@/src/assets/homepage/work_background.png";
import leftIcon from "@/src/assets/homepage/left_icon.png";
import rightIcon from "@/src/assets/homepage/right_icon.png";
import qesHomepage from "@/src/assets/homepage/qes_homepage.png";
import gogowashHomepage from "@/src/assets/homepage/gogowash_homepage.png";
import furboticsHomepage from "@/src/assets/homepage/furbotics_homepage.png";
import beaverHomepage from "@/src/assets/homepage/beaver_homepage.png";
import samharbsHomepage from "@/src/assets/homepage/samharbs_homepage.png";
import "./WebDevWorkProudSection.css";

const WORK_CARDS = [
  {
    id: "qes",
    websitePreview: qesHomepage,
    title: "Web Design and Development Case study | UI/UX | Ed Tech",
    description:
      "QES Academy Web Design & Development: A Success Story in Building Profitable Growth",
    href: "/portfolio",
  },
  {
    id: "gogowash",
    websitePreview: gogowashHomepage,
    title: "Web Design and Development Case Study | Pet Care | E-Commerce",
    description:
      "GoGo Wash: Singapore's First 24/7 One-Stop Pet Care Hub — Built for Growth",
    href: "/portfolio",
  },
  {
    id: "furbotics",
    websitePreview: furboticsHomepage,
    title: "Web Design and Development Case Study | Technology | Pet Care",
    description:
      "Furbotics: Hassle-Free Pet Care Through a Smart, Scrollable Digital Experience",
    href: "/portfolio",
  },
  {
    id: "beaver",
    websitePreview: beaverHomepage,
    title: "Web Design and Development Case Study | Energy | Self-Service",
    description:
      "Beaver Energy: Smart Self-Service Solutions Built for Convenience and Scale",
    href: "/portfolio",
  },
  {
    id: "samharbs",
    websitePreview: samharbsHomepage,
    title: "Web Design and Development Case Study | Plumbing | Local Business",
    description:
      "Sam Harbs: Industry-Leading Plumbing Services with a Modern Web Presence",
    href: "/portfolio",
  },
];

function getVisibleCount(width) {
  if (width < 768) return 1;
  return 2;
}

export default function WebDevWorkProudSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(2);

  const maxIndex = Math.max(0, WORK_CARDS.length - visibleCount);

  const updateVisibleCount = useCallback(() => {
    setVisibleCount(getVisibleCount(window.innerWidth));
  }, []);

  useEffect(() => {
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [updateVisibleCount]);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goPrev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));
  const goNext = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));

  return (
    <section className="webdev-work-proud-section" aria-labelledby="webdev-work-proud-heading">
      <Image
        src={workBackground}
        alt=""
        fill
        priority={false}
        sizes="100vw"
        className="webdev-work-proud-bg"
      />

      <div className="webdev-work-proud-container">
        <header className="webdev-work-proud-header">
          <h2 id="webdev-work-proud-heading" className="webdev-work-proud-title">
            The Work We&apos;re Proud Of
          </h2>

          <div className="webdev-work-proud-header-row">
            <p className="webdev-work-proud-subtitle">
              Take a look at some of our top projects, proving that we deliver only the highest
              quality work.
            </p>
            <Link href="/portfolio" className="webdev-work-proud-view-all">
              <span>View All</span>
              <span className="webdev-work-proud-view-all-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </header>

        <div className="webdev-work-proud-carousel">
          <button
            type="button"
            className="webdev-work-proud-nav webdev-work-proud-nav--prev"
            onClick={goPrev}
            disabled={currentIndex === 0}
            aria-label="Previous projects"
          >
            <Image src={leftIcon} alt="" width={46} height={46} aria-hidden />
          </button>

          <div className="webdev-work-proud-track-outer">
            <div
              className="webdev-work-proud-track"
              style={{
                "--card-count": WORK_CARDS.length,
                "--visible-count": visibleCount,
                "--current-index": currentIndex,
              }}
            >
              {WORK_CARDS.map((card) => (
                <article key={card.id} className="webdev-work-proud-card">
                  <div className="webdev-work-proud-preview">
                    <div className="webdev-work-proud-preview-bar" aria-hidden />
                    <div className="webdev-work-proud-preview-scroll">
                      <Image
                        src={card.websitePreview}
                        alt={`${card.title} website preview`}
                        className="webdev-work-proud-preview-image"
                        sizes="(max-width: 767px) 90vw, 560px"
                        quality={80}
                      />
                    </div>
                  </div>

                  <div className="webdev-work-proud-card-content">
                    <h3 className="webdev-work-proud-card-title">{card.title}</h3>
                    <p className="webdev-work-proud-card-desc">{card.description}</p>

                    <Link href={card.href} className="webdev-work-proud-card-btn">
                      <span>See How We Did It</span>
                      <span className="webdev-work-proud-card-btn-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="webdev-work-proud-nav webdev-work-proud-nav--next"
            onClick={goNext}
            disabled={currentIndex >= maxIndex}
            aria-label="Next projects"
          >
            <Image src={rightIcon} alt="" width={46} height={46} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
