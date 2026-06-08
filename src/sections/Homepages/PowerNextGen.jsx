"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Button from "@/src/components/button";
import beyondBuilding2 from "@/src/assets/homepage/beyondbuilding1 (2).png";
import "./PowerNextGen.css";

const nextGenCards = [
  {
    title: "Scalable Commerce Platforms",
    description: "Cloud-native solutions built to grow with your business.",
  },
  {
    title: "Scalable Commerce Platforms",
    description: "Cloud-native solutions built to grow with your business.",
  },
  {
    title: "Scalable Commerce Platforms",
    description: "Cloud-native solutions built to grow with your business.",
  },
  {
    title: "Scalable Commerce Platforms",
    description: "Cloud-native solutions built to grow with your business.",
  },
  {
    title: "Scalable Commerce Platforms",
    description: "Cloud-native solutions built to grow with your business.",
  },
];

export default function PowerNextGen() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const getParallaxOffsets = () => {
      if (window.innerWidth <= 640) return { entry: 65, overlap: 20 };
      if (window.innerWidth <= 1023) return { entry: 90, overlap: 36 };
      return { entry: 130, overlap: 0 };
    };

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = null;

    const updateParallaxPosition = () => {
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const { entry, overlap } = getParallaxOffsets();
      const progress = (viewportHeight - rect.top) / (viewportHeight + rect.height * 0.45);
      const clampedProgress = Math.min(Math.max(progress, 0), 1);
      const offset = entry - (entry + overlap) * clampedProgress;
      // Avoid downward push so this section stays fully visible before next.
      section.style.setProperty("--landing-parallax-offset", `${Math.min(0, offset)}px`);
      rafId = null;
    };

    const onScrollOrResize = () => {
      if (mediaQuery.matches) {
        section.style.removeProperty("--landing-parallax-offset");
        return;
      }

      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateParallaxPosition);
    };

    onScrollOrResize();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Powering next-gen ecommerce experiences"
      className="landing-section-height landing-sticky-desktop landing-parallax-scroll relative z-[6] bg-[#111214] py-6 text-white sm:py-8 lg:py-10"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--landing-navbar-height))] w-full max-w-[1300px] flex-col justify-start px-4 pt-2 sm:px-6 sm:pt-3 lg:px-10 lg:pt-4">
        <p className="text-center text-[30px] font-light leading-tight text-white/90 sm:text-[38px] lg:text-[36px]">
          Powering Next-Gen
        </p>
        <h2 className="mt-1 text-center text-[32px] font-semibold leading-tight sm:text-[42px] lg:text-[42px]">
          ECommerce Experiences
        </h2>

        <div className="power-nextgen-cards-wrap mx-auto mt-8 w-full max-w-[1060px] border border-white/35 lg:mt-10">
          <div className="power-nextgen-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {nextGenCards.map((card, idx) => (
              <article
                key={`nextgen-card-${idx}`}
                className="power-nextgen-card flex min-h-[210px] flex-col items-center justify-start px-4 py-7 text-center lg:min-h-[248px] lg:px-5 lg:py-8"
              >
                <Image
                  src={beyondBuilding2}
                  alt={card.title}
                  className="power-nextgen-card-icon h-[34px] w-[34px] object-contain"
                  loading="lazy"
                  decoding="async"
                  sizes="34px"
                />
                <h3 className="power-nextgen-card-title mt-4 text-[16px] font-semibold lg:mt-5 lg:text-[17px]">
                  {card.title}
                </h3>
                <p className="power-nextgen-card-description mt-3.5 max-w-[185px] text-[13px] leading-relaxed sm:text-sm lg:mt-4">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-9 flex justify-center lg:mt-10">
          <Button text="Build With Us" />
        </div>
      </div>
    </section>
  );
}