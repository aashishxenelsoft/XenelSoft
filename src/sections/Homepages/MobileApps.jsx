"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/src/components/button";
import iphone1 from "@/src/assets/homepage/iphone_1.png";
import iphone2 from "@/src/assets/homepage/iphone_2.png";
import iphone3 from "@/src/assets/homepage/iphone_3.png";
import iphone4 from "@/src/assets/homepage/iphone_4.png";
import iphone5 from "@/src/assets/homepage/iphone_5.png";
import iphone6 from "@/src/assets/homepage/iphone_6.png";
import iphone7 from "@/src/assets/homepage/iphone_7.png";
import iphone8 from "@/src/assets/homepage/iphone_8.png";

const phoneScreens = [iphone1, iphone2, iphone3, iphone4, iphone5, iphone6, iphone7, iphone8];
const mobileLoopColumns = [...phoneScreens, ...phoneScreens];
const desktopLoopColumns = [...phoneScreens, ...phoneScreens];

export default function MobileApps() {
  const sectionRef = useRef(null);
  const desktopTrackRef = useRef(null);
  const [desktopStep, setDesktopStep] = useState(0);
  const [desktopAnimating, setDesktopAnimating] = useState(true);
  const [desktopOffsets, setDesktopOffsets] = useState([]);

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
      section.style.setProperty("--landing-parallax-offset", `${offset}px`);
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

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setDesktopStep((prevStep) => prevStep + 2);
      setDesktopAnimating(true);
    }, 2400);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const updateDesktopOffsets = () => {
      if (!desktopTrackRef.current) return;
      const cards = desktopTrackRef.current.querySelectorAll(".mobileapps-desktop-phone");
      setDesktopOffsets(Array.from(cards, (card) => card.offsetLeft));
    };

    updateDesktopOffsets();
    window.addEventListener("resize", updateDesktopOffsets);

    return () => window.removeEventListener("resize", updateDesktopOffsets);
  }, []);

  const handleDesktopTransitionEnd = () => {
    if (desktopStep < phoneScreens.length) return;
    setDesktopAnimating(false);
    setDesktopStep(0);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setDesktopAnimating(true));
    });
  };

  const handleDesktopNext = () => {
    setDesktopAnimating(true);
    setDesktopStep((prevStep) => prevStep + 2);
  };

  const handleDesktopPrev = () => {
    if (desktopStep === 0) {
      setDesktopAnimating(false);
      setDesktopStep(phoneScreens.length);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setDesktopAnimating(true);
          setDesktopStep(phoneScreens.length - 2);
        });
      });
      return;
    }

    setDesktopAnimating(true);
    setDesktopStep((prevStep) => Math.max(0, prevStep - 2));
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Mobile apps"
      className="landing-parallax-scroll relative overflow-hidden bg-[#111214] py-14 text-white sm:py-16 lg:py-20"
      style={{ zIndex: 4, fontFamily: "Manrope, sans-serif" }}
    >
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-10">
        <div className="mt-4 max-w-[590px] text-left">
          <h2 className="text-[38px] font-light leading-[1.08] sm:text-[48px] lg:text-[64px]">
            Mobile Apps That
            <br />
            <span className="font-semibold">Drive Results</span>
          </h2>

          <h3 className="mt-8 text-[20px] font-semibold leading-tight sm:whitespace-nowrap sm:text-[22px]">
            Smart Mobile App Development Powered by AI
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
            We build high-performance mobile applications that combine
            intuitive design, robust functionality, and the power of AI to
            deliver exceptional user experiences. From concept to launch, our
            solutions are tailored to meet your business goals while ensuring
            scalability and security.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
            By integrating AI-driven features like personalization,
            automation, and predictive insights, we create apps that not only
            perform seamlessly but also adapt to user behavior and drive
            smarter engagement. Whether it&apos;s iOS, Android, or cross-platform
            development, we turn your ideas into intelligent, future-ready
            mobile solutions.
          </p>

          <div className="mt-7 flex justify-start">
            <Button text="Build With Us" />
          </div>
        </div>

        <div className="mobileapps-phones-wrap relative mx-auto w-full max-w-[980px]">
          <div className="mobileapps-desktop-window mx-auto hidden overflow-hidden lg:block">
            <div
              ref={desktopTrackRef}
              className="mobileapps-phones-track mobileapps-desktop-track flex items-end"
              style={{
                transform: `translateX(-${desktopOffsets[desktopStep] ?? 0}px)`,
                transition: desktopAnimating ? "transform 760ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
              }}
              onTransitionEnd={handleDesktopTransitionEnd}
            >
              {desktopLoopColumns.map((phone, idx) => (
                <div
                  key={`desktop-loop-${idx}`}
                  className="mobileapps-desktop-phone relative shrink-0 overflow-hidden rounded-[26px] bg-[#191a1d]"
                  style={{
                    marginRight:
                      idx === desktopLoopColumns.length - 1
                        ? "0px"
                        : idx % 2 === 1
                          ? "var(--desktop-preview-gap)"
                          : "var(--desktop-gap)",
                  }}
                >
                  <Image
                    src={phone}
                    alt={`Mobile app screen ${(idx % phoneScreens.length) + 1}`}
                    fill
                    sizes="(min-width: 1280px) 196px, 182px"
                    className="mobileapps-screen-image"
                    loading="lazy"
                    decoding="async"
                    placeholder="blur"
                    quality={75}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mobileapps-phones-track mobileapps-mobile-track flex items-end gap-3 sm:gap-5 lg:hidden">
            {mobileLoopColumns.map((phone, idx) => (
              <div
                key={`mobile-loop-${idx}`}
                className="relative h-[292px] w-[136px] shrink-0 overflow-hidden rounded-[24px] bg-[#191a1d] sm:h-[330px] sm:w-[152px]"
              >
                <Image
                  src={phone}
                  alt={`Mobile app screen ${(idx % phoneScreens.length) + 1}`}
                  fill
                  sizes="(min-width: 640px) 152px, 136px"
                  className="mobileapps-screen-image"
                  loading="lazy"
                  decoding="async"
                  placeholder="blur"
                  quality={75}
                />
              </div>
            ))}
          </div>

          <div className="mt-5 hidden justify-center lg:flex">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
              <button
                type="button"
                aria-label="Show previous screens"
                onClick={handleDesktopPrev}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white"
              >
                &lt;
              </button>
              <button
                type="button"
                aria-label="Show next screens"
                onClick={handleDesktopNext}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-white/70 transition hover:bg-white/15 hover:text-white"
              >
                &gt;
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .mobileapps-phones-wrap {
          --desktop-card-size: 182px;
          --desktop-card-height: 394px;
          --desktop-gap: 20px;
          --desktop-preview-gap: 46px;
        }

        .mobileapps-desktop-window {
          width: calc((var(--desktop-card-size) * 2) + var(--desktop-gap) + 112px);
          overflow: hidden;
          mask-image: linear-gradient(
            to right,
            black 0,
            black 85%,
            rgba(0, 0, 0, 0.22) 96%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            black 0,
            black 85%,
            rgba(0, 0, 0, 0.22) 96%,
            transparent 100%
          );
        }

        .mobileapps-desktop-track {
          width: max-content;
        }

        .mobileapps-desktop-phone {
          width: var(--desktop-card-size);
          height: var(--desktop-card-height);
          border-radius: 26px;
        }

        .mobileapps-screen-image {
          object-fit: contain;
          object-position: center;
          background: #0f1012;
        }

        @media (min-width: 1280px) {
          .mobileapps-phones-wrap {
            --desktop-card-size: 196px;
            --desktop-card-height: 424px;
            --desktop-gap: 22px;
            --desktop-preview-gap: 50px;
          }

          .mobileapps-desktop-window {
            width: calc((var(--desktop-card-size) * 2) + var(--desktop-gap) + 124px);
          }
        }

        @media (max-width: 1023px) {
          .mobileapps-phones-wrap {
            overflow: hidden;
            mask-image: linear-gradient(
              to right,
              transparent 0,
              black 8%,
              black 92%,
              transparent 100%
            );
            -webkit-mask-image: linear-gradient(
              to right,
              transparent 0,
              black 8%,
              black 92%,
              transparent 100%
            );
          }

          .mobileapps-mobile-track {
            width: max-content;
            animation: mobileapps-horizontal-scroll 18s linear infinite;
          }
        }

        @keyframes mobileapps-horizontal-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>

  );
}
