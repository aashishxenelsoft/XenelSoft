"use client";

import { useEffect, useRef } from "react";
import Button from "@/src/components/button";

export default function BuildLabelApps() {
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
      // Prevent downward push that creates visible gap between sections.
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
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Build your white label apps"
      className="landing-section-height landing-sticky-desktop landing-parallax-scroll relative z-[5] overflow-hidden bg-[#efefef] py-0 text-black"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--landing-navbar-height))] w-full max-w-[1300px] items-start px-4 pb-12 pt-10 sm:px-6 sm:pt-12 lg:px-10 lg:pt-16">
        <div className="max-w-[620px] text-left">
          <h2 className="text-[38px] font-light leading-[1.08] sm:text-[48px] lg:text-[56px]">
            Build Your
            <br />
            <span className="font-semibold">White Label Apps</span>
          </h2>

          <h3 className="mt-6 text-[20px] font-semibold leading-tight sm:whitespace-nowrap sm:text-[22px]">
            Smart Mobile App Development Powered by AI
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-black/75 sm:text-base">
            We build high-performance mobile applications that combine intuitive design, robust
            functionality, and the power of AI to deliver exceptional user experiences. From
            concept to launch, our solutions are tailored to meet your business goals while
            ensuring scalability and security.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-black/70 sm:text-base">
            By integrating AI-driven features like personalization, automation, and predictive
            insights, we create apps that not only perform seamlessly but also adapt to user
            behavior and drive smarter engagement. Whether it&apos;s iOS, Android, or cross-platform
            development, we turn your ideas into intelligent, future-ready mobile solutions.
          </p>

          <div className="mt-7 flex justify-start">
            <Button text="Talk to Experts" />
          </div>
        </div>
      </div>
    </section>
  );
}