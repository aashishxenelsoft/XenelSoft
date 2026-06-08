"use client";

import { useEffect, useRef } from "react";

const gameHighlights = [
  {
    title: "Real-Time & Multiplayer Gameplay",
    description: "Seamless interactions that keep users connected and engaged.",
  },
  {
    title: "Stunning Graphics & Smooth Performance",
    description: "High-quality visuals optimized for flawless gameplay.",
  },
  {
    title: "Advanced Tech Integration",
    description: "AI, AR/VR, and cloud-powered gaming experiences.",
  },
  {
    title: "Analytics & Engagement Tools",
    description: "Track behavior, boost retention, and improve gameplay continuously.",
  },
];

export default function GamePlayer() {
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
      aria-label="Games that players cannot put down"
      className="relative z-[7] overflow-hidden bg-[#0d0f12] py-14 text-white sm:py-16 lg:py-20"
    >
      {/* There are some changes in the code so we are adding a comment so that i can remember to change this part in future */}
      <div
        className="absolute inset-y-0 left-0 w-[62%] overflow-hidden [-webkit-mask-image:linear-gradient(to_right,white_0%,rgba(255,255,255,0.92)_58%,rgba(255,255,255,0.35)_82%,transparent_100%)] [mask-image:linear-gradient(to_right,white_0%,rgba(255,255,255,0.92)_58%,rgba(255,255,255,0.35)_82%,transparent_100%)] [-webkit-mask-size:100%_100%] [mask-size:100%_100%] [-webkit-mask-repeat:no-repeat] [mask-repeat:no-repeat]"
        aria-hidden="true"
      >
        <video
          src="/api/games-bg-video"
          className="h-full w-full object-cover object-center"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-black/46" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[58%] bg-linear-to-r from-black/45 via-black/18 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[44%] bg-linear-to-l from-black/62 via-black/26 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] bg-linear-to-t from-black/45 via-black/14 to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100svh-var(--landing-navbar-height))] w-full max-w-[1300px] items-center px-4 pb-16 pt-12 sm:px-6 sm:pb-18 sm:pt-14 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="ml-auto w-full max-w-[580px]">
          <h2 className="text-center text-[44px] font-light leading-[1.08] sm:text-[52px] lg:text-right lg:text-[58px]">
            Games That
            <br />
            <span className="font-medium">Players Can&apos;t Put Down</span>
          </h2>

          <p className="mt-4 text-center text-sm leading-relaxed text-white/78 sm:text-[15px] lg:text-right">
            We develop mobile games that combine performance, creativity, and engagement to
            deliver unforgettable user experiences. Our solutions are designed to keep players
            immersed while ensuring smooth functionality across all devices.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {gameHighlights.map((item) => (
              <article
                key={item.title}
                className="rounded-[14px] border border-white/24 bg-black/15 p-4 text-center backdrop-blur-[1px]"
              >
                <h3 className="text-sm font-semibold leading-snug text-[#e40049]">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/80">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
