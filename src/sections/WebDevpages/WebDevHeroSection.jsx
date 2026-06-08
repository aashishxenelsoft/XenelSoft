"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WebDevHeroBrowserCode } from "./WebDevHeroCodePanel";
import "./WebDevHeroSection.css";
import xploreIcon from "@/src/assets/homepage/xplore.png";
import engageIcon from "@/src/assets/homepage/engage.png";
import elevateIcon from "@/src/assets/homepage/elevate.png";
import trackIcon from "@/src/assets/homepage/track.png";

const HERO_PROCESS_CARDS = [
  {
    id: "xplore",
    step: "01",
    accentColor: "#62e9e6",
    icon: xploreIcon,
    title: "Xplore",
    description: "Audit goals, audience, competitors & opportunity.",
  },
  {
    id: "engage",
    step: "02",
    accentColor: "#7ec0ec",
    icon: engageIcon,
    title: "Engage",
    description: "Strategy & UX workshops with your stakeholders.",
  },
  {
    id: "elevate",
    step: "03",
    accentColor: "#dabf89",
    icon: elevateIcon,
    title: "Elevate",
    description: "Design, code & ship a production-grade site.",
  },
  {
    id: "track",
    step: "04",
    accentColor: "#d2abcc",
    icon: trackIcon,
    title: "Track",
    description: "Measure, A/B test & iterate for revenue.",
  },
];

const PROCESS_LOADER_STEP_MS = 1500;
const PROCESS_LINE_ANIMATION_MS = 650;

const floatCards = [
  {
    id: "build",
    position: "top-right",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M8 4.5V8L10.5 9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    value: "3 weeks",
    label: "AVG BUILD",
  },
  {
    id: "lighthouse",
    position: "center-left",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2 12h12M4 12V6l4-3 4 3v6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M8 3v9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    value: "98/100",
    label: "LIGHTHOUSE",
  },
];

const trafficCardIcon = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M2 11l3.5-4 3 2.5L11 5l3 3"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HERO_VARIANTS = {
  "web-development": {
    breadcrumbCurrent: "Web Development",
    badge: "10+ Years · Award-Winning Web Studio",
    rotatingWords: ["elevate.", "launch.", "scale.", "convert."],
    description:
      "We design, engineer & grow high-performance websites for ambitious brands — from strategy to ship to scale. One team. One process. Measurable results.",
    browserUrl: "yourbrand.com/preview",
    floatTopRight: { value: "3 weeks", label: "AVG BUILD" },
    floatCenterLeft: { value: "98/100", label: "LIGHTHOUSE" },
    traffic: { value: "+210%", label: "AVG TRAFFIC LIFT" },
    elevateDescription: "Design, code & ship a production-grade site.",
  },
  shopify: {
    breadcrumbCurrent: "Shopify Development",
    badge: "10+ Years · Certified Shopify Partners",
    rotatingWords: ["sell.", "scale.", "grow.", "convert."],
    description:
      "We design, build & grow high-converting Shopify stores for ambitious brands — from strategy to launch to scale. One team. One process. Measurable revenue.",
    browserUrl: "yourstore.myshopify.com",
    floatTopRight: { value: "2 weeks", label: "AVG LAUNCH" },
    floatCenterLeft: { value: "40%+", label: "CONV. LIFT" },
    traffic: { value: "+185%", label: "AVG REVENUE LIFT" },
    elevateDescription: "Custom themes, apps & a launch-ready Shopify store.",
  },
  wordpress: {
    breadcrumbCurrent: "WordPress Development",
    badge: "10+ Years · Expert WordPress Developers",
    rotatingWords: ["build.", "manage.", "scale.", "optimize."],
    description:
      "We design, develop & maintain powerful WordPress websites for ambitious brands — from custom themes to plugins, migrations & ongoing support. One team. One process. Measurable growth.",
    browserUrl: "yourbrand.com/wp-admin",
    floatTopRight: { value: "2 weeks", label: "AVG LAUNCH" },
    floatCenterLeft: { value: "99.9%", label: "UPTIME" },
    traffic: { value: "+160%", label: "AVG TRAFFIC LIFT" },
    elevateDescription: "Custom themes, plugins & a production-ready WordPress site.",
  },
  laravel: {
    breadcrumbCurrent: "Laravel Development",
    badge: "10+ Years · Expert Laravel Developers",
    rotatingWords: ["build.", "scale.", "secure.", "deliver."],
    description:
      "We design, develop & scale robust Laravel applications for ambitious brands — from APIs and dashboards to enterprise platforms & ongoing support. One team. One process. Measurable results.",
    browserUrl: "yourapp.com/dashboard",
    floatTopRight: { value: "4 weeks", label: "AVG BUILD" },
    floatCenterLeft: { value: "99.9%", label: "UPTIME" },
    traffic: { value: "+175%", label: "AVG PERF. LIFT" },
    elevateDescription: "Custom modules, APIs & a production-ready Laravel application.",
  },
  magento: {
    breadcrumbCurrent: "Magento Development",
    badge: "10+ Years · Certified Magento Experts",
    rotatingWords: ["sell.", "scale.", "grow.", "convert."],
    description:
      "We design, build & grow high-performing Magento stores for ambitious brands — from custom themes to extensions, migrations & enterprise eCommerce. One team. One process. Measurable revenue.",
    browserUrl: "yourstore.com/admin",
    floatTopRight: { value: "3 weeks", label: "AVG LAUNCH" },
    floatCenterLeft: { value: "35%+", label: "CONV. LIFT" },
    traffic: { value: "+190%", label: "AVG REVENUE LIFT" },
    elevateDescription: "Custom themes, extensions & a launch-ready Magento store.",
  },
};

const WORD_CYCLE_MS = 3000;
const DICE_ROLL_MS = 900;

function TrophyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M4.5 1.5h5v2.5c0 1.38-1.12 2.5-2.5 2.5h-.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 2.5h2.5v1c0 1.1-.9 2-2 2H2M11.5 2.5H9v1c0 1.1.9 2 2 2h.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 6.5v2M5.5 12.5h3M6 8.5h2v4"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WebDevHeroSection({ variant = "web-development" }) {
  const config = HERO_VARIANTS[variant] ?? HERO_VARIANTS["web-development"];
  const rotatingWords = config.rotatingWords;
  const diceWords = [...rotatingWords, rotatingWords[0]];
  const processCards = HERO_PROCESS_CARDS.map((card) =>
    card.id === "elevate" ? { ...card, description: config.elevateDescription } : card
  );
  const heroFloatCards = floatCards.map((card) => {
    if (card.id === "build") {
      return { ...card, value: config.floatTopRight.value, label: config.floatTopRight.label };
    }
    if (card.id === "lighthouse") {
      return { ...card, value: config.floatCenterLeft.value, label: config.floatCenterLeft.label };
    }
    return card;
  });
  const heroTrafficCard = {
    icon: trafficCardIcon,
    value: config.traffic.value,
    label: config.traffic.label,
  };

  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const rafRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const [sceneTransform, setSceneTransform] = useState(
    "perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0px, 0px, 0)"
  );
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [wordIndex, setWordIndex] = useState(0);
  const [diceTransition, setDiceTransition] = useState(true);
  const [processLoaderStep, setProcessLoaderStep] = useState(0);
  const [completedCards, setCompletedCards] = useState(0);
  const wordIndexRef = useRef(0);

  const tick = useCallback(() => {
    const lerp = 0.1;
    currentRef.current.x += (targetRef.current.x - currentRef.current.x) * lerp;
    currentRef.current.y += (targetRef.current.y - currentRef.current.y) * lerp;

    const { x, y } = currentRef.current;
    const moveAmount = 18;
    const tiltAmount = 5;

    const translateX = x * moveAmount;
    const translateY = y * moveAmount;
    const rotateY = x * tiltAmount;
    const rotateX = -y * tiltAmount;

    setSceneTransform(
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${translateX}px, ${translateY}px, 0)`
    );

    const settled =
      Math.abs(targetRef.current.x - currentRef.current.x) < 0.001 &&
      Math.abs(targetRef.current.y - currentRef.current.y) < 0.001;

    if (settled) {
      rafRef.current = null;
      return;
    }

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const startAnimation = useCallback(() => {
    if (!motionEnabled || rafRef.current) return;
    rafRef.current = requestAnimationFrame(tick);
  }, [motionEnabled, tick]);

  const handleMouseMove = useCallback(
    (event) => {
      if (!motionEnabled || !visualRef.current) return;

      const rect = visualRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = (event.clientX - centerX) / (rect.width / 2);
      const y = (event.clientY - centerY) / (rect.height / 2);

      targetRef.current = {
        x: Math.max(-1, Math.min(1, x)),
        y: Math.max(-1, Math.min(1, y)),
      };
      startAnimation();
    },
    [motionEnabled, startAnimation]
  );

  const handleMouseLeave = useCallback(() => {
    targetRef.current = { x: 0, y: 0 };
    startAnimation();
  }, [startAnimation]);

  const advanceWord = useCallback(() => {
    const prev = wordIndexRef.current;

    if (prev === rotatingWords.length) {
      setDiceTransition(false);
      wordIndexRef.current = 1;
      setWordIndex(0);
      requestAnimationFrame(() => {
        setWordIndex(1);
        requestAnimationFrame(() => setDiceTransition(true));
      });
      return;
    }

    const next = prev + 1;
    wordIndexRef.current = next;
    setDiceTransition(true);
    setWordIndex(next);
  }, [rotatingWords.length]);

  useEffect(() => {
    if (!motionEnabled) return undefined;

    wordIndexRef.current = 0;
    setWordIndex(0);
    setDiceTransition(true);

    const id = window.setInterval(advanceWord, WORD_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [motionEnabled, advanceWord, variant]);

  useEffect(() => {
    if (!motionEnabled) {
      setProcessLoaderStep(HERO_PROCESS_CARDS.length + 1);
      setCompletedCards(HERO_PROCESS_CARDS.length);
      return undefined;
    }

    setProcessLoaderStep(0);
    setCompletedCards(0);
    const id = window.setInterval(() => {
      setProcessLoaderStep((prev) => {
        if (prev >= HERO_PROCESS_CARDS.length + 1) {
          setCompletedCards(0);
          return 0;
        }
        return prev + 1;
      });
    }, PROCESS_LOADER_STEP_MS);

    return () => window.clearInterval(id);
  }, [motionEnabled]);

  useEffect(() => {
    if (!motionEnabled || processLoaderStep === 0) return undefined;

    const id = window.setTimeout(() => {
      setCompletedCards(processLoaderStep);
    }, PROCESS_LINE_ANIMATION_MS);

    return () => window.clearTimeout(id);
  }, [processLoaderStep, motionEnabled]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      const enabled = !media.matches;
      setMotionEnabled(enabled);
      if (!enabled) {
        setWordIndex(0);
        wordIndexRef.current = 0;
        setProcessLoaderStep(HERO_PROCESS_CARDS.length + 1);
        setCompletedCards(HERO_PROCESS_CARDS.length);
      }
    };
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="webdev-hero-section"
      aria-labelledby="webdev-hero-heading"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="webdev-hero-bg-grid" aria-hidden="true" />
      <div className="webdev-hero-bg-glow" aria-hidden="true" />

      <div className="webdev-hero-container">
        <nav className="webdev-hero-breadcrumb" aria-label="Breadcrumb">
          <Link href="/#solutions" className="webdev-hero-breadcrumb-link">
            Services
          </Link>
          <span className="webdev-hero-breadcrumb-separator" aria-hidden="true">
            &gt;
          </span>
          <span className="webdev-hero-breadcrumb-current">{config.breadcrumbCurrent}</span>
        </nav>

        <div className="webdev-hero-grid">
          <div className="webdev-hero-content">
            <div className="webdev-hero-badge">
              <TrophyIcon />
              <span>{config.badge}</span>
            </div>

            <h1 id="webdev-hero-heading" className="webdev-hero-title">
              Let&apos;s start with us to{" "}
              <span className="webdev-hero-title-rotator" aria-live="polite">
                <span className="webdev-hero-title-rotator-sizer" aria-hidden="true">
                  {rotatingWords[rotatingWords.length - 1]}
                </span>
                <span className="webdev-hero-title-rotator-stage">
                  <span
                    className={`webdev-hero-title-dice${diceTransition ? " is-rolling" : ""}`}
                    style={{
                      transform: `rotateX(${-wordIndex * 90}deg)`,
                      transitionDuration: diceTransition ? `${DICE_ROLL_MS}ms` : "0ms",
                    }}
                  >
                    {diceWords.map((word, index) => (
                      <span
                        key={`${word}-${index}`}
                        className="webdev-hero-title-accent webdev-hero-title-dice-face"
                        style={{ transform: `rotateX(${index * 90}deg) translateZ(0.65em)` }}
                      >
                        <span className="webdev-hero-title-accent-inner">{word}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </h1>

            <p className="webdev-hero-description">{config.description}</p>

            <div className="webdev-hero-actions">
              <Link href="/contact-us" className="webdev-hero-btn webdev-hero-btn--primary">
                Talk to an Expert
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link href="/portfolio" className="webdev-hero-btn webdev-hero-btn--secondary">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M5.5 4.5v5l4-2.5-4-2.5z" fill="currentColor" />
                </svg>
                View Our Work
              </Link>
            </div>
          </div>

          <div ref={visualRef} className="webdev-hero-visual">
            <div className="webdev-hero-visual-stack">
              <div className="webdev-hero-mockup-wrap" aria-hidden="true">
                <div
                  className="webdev-hero-mockup-scene"
                  style={{ transform: sceneTransform }}
                >
              {heroFloatCards.map((card) => (
                <div
                  key={card.id}
                  className={`webdev-hero-float-card webdev-hero-float-card--${card.position}`}
                >
                  <span className="webdev-hero-float-icon">{card.icon}</span>
                  <div className="webdev-hero-float-body">
                    <strong className="webdev-hero-float-value">{card.value}</strong>
                    <span className="webdev-hero-float-label">{card.label}</span>
                  </div>
                </div>
              ))}

              <div className="webdev-hero-browser">
                <div className="webdev-hero-browser-chrome">
                  <span className="webdev-hero-dot webdev-hero-dot--red" />
                  <span className="webdev-hero-dot webdev-hero-dot--yellow" />
                  <span className="webdev-hero-dot webdev-hero-dot--green" />
                  <div className="webdev-hero-browser-url">{config.browserUrl}</div>
                </div>
                <div className="webdev-hero-browser-body">
                  <div className="webdev-hero-browser-nav" />
                  <WebDevHeroBrowserCode active={motionEnabled} />
                  <div className="webdev-hero-browser-cards">
                    <div className="webdev-hero-browser-card" />
                    <div className="webdev-hero-browser-card" />
                    <div className="webdev-hero-browser-card" />
                  </div>
                </div>

                <div className="webdev-hero-float-card webdev-hero-float-card--browser-bottom">
                  <span className="webdev-hero-float-icon">{heroTrafficCard.icon}</span>
                  <div className="webdev-hero-float-body">
                    <strong className="webdev-hero-float-value">{heroTrafficCard.value}</strong>
                    <span className="webdev-hero-float-label">{heroTrafficCard.label}</span>
                  </div>
                </div>
              </div>

              <div className="webdev-hero-phone">
                <div className="webdev-hero-phone-notch" />
                <div className="webdev-hero-phone-screen">
                  <div className="webdev-hero-phone-line webdev-hero-phone-line--lg" />
                  <div className="webdev-hero-phone-line webdev-hero-phone-line--sm" />
                  <div className="webdev-hero-phone-btn" />
                </div>
              </div>
                </div>
              </div>

              <div className="webdev-hero-process-grid">
                {processCards.map((card, index) => {
                  const isLineActive = index < processLoaderStep;
                  const isComplete = index < completedCards;

                  return (
                  <article
                    key={card.id}
                    className={`webdev-hero-process-card${isComplete ? " is-complete" : ""}`}
                    style={{ "--process-accent": card.accentColor }}
                  >
                    <span className="webdev-hero-process-step">{card.step}</span>
                    <div className="webdev-hero-process-icon-wrap">
                      <Image
                        src={card.icon}
                        alt=""
                        width={18}
                        height={18}
                        className="webdev-hero-process-icon"
                      />
                    </div>
                    <h3 className="webdev-hero-process-title">{card.title}</h3>
                    <p className="webdev-hero-process-desc">{card.description}</p>
                    <span
                      className={`webdev-hero-process-loader${isLineActive ? " is-active" : ""}`}
                      aria-hidden="true"
                    />
                  </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
