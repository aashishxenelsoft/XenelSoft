"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import portfolio1 from "@/src/assets/homepage/portfolio_1.png";
import swornLogo from "@/src/assets/homepage/sworn.png";
import portfolio2 from "@/src/assets/homepage/portfolio_2.png";
import serenaLogo from "@/src/assets/homepage/serena.png";
import portfolio3 from "@/src/assets/homepage/portfolio_3.png";
import juperraLogo from "@/src/assets/homepage/juperra.png";
import portfolio4 from "@/src/assets/homepage/portfolio_4.png";
import ridextraLogo from "@/src/assets/homepage/ridextra.png";
import portfolio5 from "@/src/assets/homepage/portfolio_5.png";
import livingpodLogo from "@/src/assets/homepage/livingpod.png";
import portfolio6 from "@/src/assets/homepage/portfolio_6.png";
import gogowashLogo from "@/src/assets/homepage/gogowash.png";
import portfolio7 from "@/src/assets/homepage/portfolio_7.jpg";
import qesLogo from "@/src/assets/homepage/qes2.png";
import portfolio8 from "@/src/assets/homepage/portfolio_8.jpg";
import furboticsTitle from "@/src/assets/homepage/furbotics.png";
import portfolio9 from "@/src/assets/homepage/portfolio_9.jpg";
import beaverLogo from "@/src/assets/homepage/beaver.png";
import portfolio10 from "@/src/assets/homepage/portfolio_10.jpg";
import samHarbsLogo from "@/src/assets/homepage/sam_harbs.png";
import gogowashHomepage from "@/src/assets/homepage/gogowash_homepage.png";
import qesHomepage from "@/src/assets/homepage/qes_homepage.png";
import furboticsHomepage from "@/src/assets/homepage/furbotics_homepage.png";
import beaverHomepage from "@/src/assets/homepage/beaver_homepage.png";
import samharbsHomepage from "@/src/assets/homepage/samharbs_homepage.png";
import "./PortfolioShowcaseSection.css";

const FEATURED_CARDS = [
  {
    id: "portfolio-1",
    background: portfolio1,
    logo: swornLogo,
    title: "Sworn",
    description:
      "Sworn is a goal-based social accountability platform built to help you stay consistent and actually finish what you start. We believe that real growth doesn't happen alone—it happens with structure, visibility, and the right community around you.",
    buttonText: "View App",
    buttonHref: "#",
    buttonBg: "#fcae00",
    buttonColor: "#000000",
    buttonHover: "#e09d00",
    logoSize: "clamp(48px, 5.5vw, 68px)",
    videoSrc: "/api/sworn-video",
  },
  {
    id: "portfolio-2",
    background: portfolio2,
    logo: serenaLogo,
    title: "Serena",
    description:
      "Serena is a smart care marketplace built to help families find trusted caregivers for child care, pet care, and elderly care. We believe quality care starts with the right match—it happens with transparent profiles, AI-powered search, and support you can rely on.",
    buttonText: "View App",
    buttonHref: "#",
    buttonBg: "#bd49d5",
    buttonColor: "#ffffff",
    buttonHover: "#a83bc0",
    logoSize: "clamp(28px, 3vw, 40px)",
    videoSrc: "/api/serena-video",
  },
  {
    id: "portfolio-3",
    background: portfolio3,
    logo: juperraLogo,
    title: "JUPERRA",
    description:
      "JUPERRA is a technology-driven connection platform powered by CareCrafter Inc., a Delaware-registered technology company, built on simplicity, transparency, and trust. We enable families and independent caregivers to connect directly through a secure digital marketplace.",
    buttonText: "View App",
    buttonHref: "#",
    buttonBg: "#4a9ea3",
    buttonColor: "#ffffff",
    buttonHover: "#3d868a",
    logoSize: "clamp(48px, 5.5vw, 68px)",
    videoSrc: "/api/juperra-video",
  },
  {
    id: "portfolio-4",
    background: portfolio4,
    logo: ridextraLogo,
    title: "RideXtra",
    description:
      "This ride application is a smart, reliable mobility platform designed to connect riders with verified drivers in real time. Built for convenience, safety, and efficiency, the app ensures seamless travel experiences for passengers while creating flexible earning opportunities for drivers.",
    buttonText: "View App",
    buttonHref: "#",
    buttonBg: "#ffd011",
    buttonColor: "#000000",
    buttonHover: "#e6bc0f",
    logoSize: "clamp(28px, 3vw, 40px)",
    videoSrc: "/api/ridextra-video",
  },
  {
    id: "portfolio-5",
    background: portfolio5,
    logo: livingpodLogo,
    title: "Living Pod",
    description:
      "LivingPod is a dedicated platform for the creative community to escape the noise of traditional social media. It's designed and inspired by the social dynamics of living room conversations in a digital space. The platform brings creators together not just to connect, but to share ideas, discover new friends, and tell their stories in an environment designed for true social bonding.",
    buttonText: "View App",
    buttonHref: "#",
    buttonBg: "#ff9600",
    buttonColor: "#ffffff",
    buttonHover: "#e68700",
    logoSize: "clamp(36px, 4vw, 52px)",
    videoSrc: "/api/livingpod-video",
  },
  {
    id: "portfolio-6",
    background: portfolio6,
    logo: gogowashLogo,
    title: "GoGo Wash",
    description:
      "GoGo Wash is Singapore's first 24/7 one-stop hub for pets, making pet care convenient, stress-free, and always available when you need it.",
    buttonText: "View Website",
    buttonHref: "#",
    buttonBg: "#ffd011",
    buttonColor: "#000000",
    buttonHover: "#e6bc0f",
    logoSize: "clamp(48px, 5.5vw, 68px)",
    websitePreview: gogowashHomepage,
  },
  {
    id: "portfolio-7",
    background: portfolio7,
    logo: qesLogo,
    title: "QES Safety",
    description:
      "QE Safety Consultancy Pte Ltd is one of the best Consulting Firms in Singapore. They create and sustain businesses. QE Safety Consultancy Pte Ltd is one-stop service provider for comprehensive Business Consultancy.",
    buttonText: "View Website",
    buttonHref: "#",
    buttonBg: "#345afa",
    buttonColor: "#ffffff",
    buttonHover: "#2a4ad8",
    logoSize: "clamp(36px, 4vw, 52px)",
    logoOffset: "clamp(6px, 0.8vw, 10px)",
    websitePreview: qesHomepage,
  },
  {
    id: "portfolio-8",
    background: portfolio8,
    title: "Furbotics",
    titleImage: furboticsTitle,
    description:
      "Their machines provide a hassle-free pet care experience, ensuring cleanliness and comfort every time. They cater to the evolving needs of pet owners and businesses, offering reliable and efficient solutions for exploring efficient solutions.",
    buttonText: "View Website",
    buttonHref: "#",
    buttonBg: "#757575",
    buttonColor: "#ffffff",
    buttonHover: "#656565",
    websitePreview: furboticsHomepage,
    preserveLogoGap: true,
    logoSize: "clamp(36px, 4vw, 52px)",
  },
  {
    id: "portfolio-9",
    background: portfolio9,
    logo: beaverLogo,
    title: "Beaver Energy",
    description:
      "Beaver Energy specializes in smart self-service solutions that make life easier for customers and create business opportunities for entrepreneurs. From automated vehicle care systems to innovative vending machines, their products are designed for convenience, efficiency, and profitability.",
    buttonText: "View Website",
    buttonHref: "#",
    buttonBg: "#233dac",
    buttonColor: "#ffffff",
    buttonHover: "#1c3191",
    logoSize: "clamp(64px, 7.5vw, 92px)",
    logoOffset: "clamp(10px, 1.2vw, 16px)",
    websitePreview: beaverHomepage,
  },
  {
    id: "portfolio-10",
    background: portfolio10,
    logo: samHarbsLogo,
    title: "Sam Harbs",
    description:
      "Harb Plumbing offers industry leading plumbing and drain services. As a trusted local plumber in Oakville, our 24-hour turbo plumbing service offers a complete range of plumbing and drain services.",
    buttonText: "View Website",
    buttonHref: "#",
    buttonBg: "#fcae00",
    buttonColor: "#ffffff",
    buttonHover: "#e09d00",
    logoSize: "clamp(52px, 6vw, 76px)",
    websitePreview: samharbsHomepage,
  },
];

export default function PortfolioShowcaseSection() {
  const [activePreviewId, setActivePreviewId] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const videoRef = useRef(null);

  const activePreviewCard = FEATURED_CARDS.find((card) => card.id === activePreviewId);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!activePreviewId || !activePreviewCard?.videoSrc) return;
    videoRef.current?.play().catch(() => {});
  }, [activePreviewId, activePreviewCard?.videoSrc]);

  useEffect(() => {
    if (!activePreviewId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        videoRef.current?.pause();
        setActivePreviewId(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activePreviewId]);

  const closePreview = () => {
    videoRef.current?.pause();
    setActivePreviewId(null);
  };

  const handlePreviewToggle = (card, event) => {
    if (!card.videoSrc && !card.websitePreview) return;

    event.preventDefault();

    if (activePreviewId === card.id) {
      closePreview();
      return;
    }

    setActivePreviewId(card.id);
  };

  return (
    <section className="portfolio-showcase-section" aria-label="Portfolio projects">
      <div className="portfolio-showcase-container">
        <div className="portfolio-showcase-list">
          {FEATURED_CARDS.map((card, index) => (
            <article key={card.id} className="portfolio-showcase-card portfolio-showcase-card--featured">
              <Image
                src={card.background}
                alt=""
                className="portfolio-showcase-card-bg"
                sizes="(max-width: 767px) 100vw, 1300px"
                priority={index === 0}
                aria-hidden
              />
              {card.websitePreview ? (
                <div className="portfolio-showcase-website-thumb" aria-hidden>
                  <div className="portfolio-showcase-website-thumb-bar" />
                  <div className="portfolio-showcase-website-thumb-scroll">
                    <Image
                      src={card.websitePreview}
                      alt=""
                      className="portfolio-showcase-website-thumb-image"
                      sizes="420px"
                      quality={85}
                    />
                  </div>
                </div>
              ) : null}
              <div className="portfolio-showcase-card-inner">
                <div
                  className={`portfolio-showcase-card-layout${
                    card.logo || card.preserveLogoGap
                      ? ""
                      : " portfolio-showcase-card-layout--no-logo"
                  }`}
                >
                  {card.logo ? (
                    <div
                      className="portfolio-showcase-logo-wrap"
                      style={
                        card.logoOffset
                          ? { marginTop: card.logoOffset }
                          : undefined
                      }
                    >
                      <Image
                        src={card.logo}
                        alt=""
                        className="portfolio-showcase-logo"
                        width={68}
                        height={68}
                        aria-hidden
                        style={{ "--portfolio-logo-size": card.logoSize }}
                      />
                    </div>
                  ) : card.preserveLogoGap ? (
                    <div
                      className="portfolio-showcase-logo-wrap portfolio-showcase-logo-spacer"
                      aria-hidden
                      style={{ "--portfolio-logo-size": card.logoSize }}
                    />
                  ) : null}
                  <div className="portfolio-showcase-card-content">
                    {card.titleImage ? (
                      <Image
                        src={card.titleImage}
                        alt={card.title}
                        className="portfolio-showcase-title-image"
                        width={260}
                        height={48}
                        priority={index < 2}
                      />
                    ) : (
                      <h2 className="portfolio-showcase-title">{card.title}</h2>
                    )}
                    <p className="portfolio-showcase-desc">{card.description}</p>
                    {card.videoSrc || card.websitePreview ? (
                      <button
                        type="button"
                        className="portfolio-showcase-view-btn"
                        style={{
                          "--portfolio-btn-bg": card.buttonBg,
                          "--portfolio-btn-color": card.buttonColor,
                          "--portfolio-btn-bg-hover": card.buttonHover,
                        }}
                        onClick={(event) => handlePreviewToggle(card, event)}
                      >
                        {card.buttonText}
                      </button>
                    ) : (
                      <a
                        href={card.buttonHref}
                        className="portfolio-showcase-view-btn"
                        style={{
                          "--portfolio-btn-bg": card.buttonBg,
                          "--portfolio-btn-color": card.buttonColor,
                          "--portfolio-btn-bg-hover": card.buttonHover,
                        }}
                      >
                        {card.buttonText}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}

        </div>
      </div>

      {isMounted && activePreviewCard?.videoSrc
        ? createPortal(
            <div
              className="portfolio-video-overlay"
              onClick={closePreview}
              role="dialog"
              aria-modal="true"
              aria-label={`${activePreviewCard.title} app preview`}
            >
              <div
                className="portfolio-video-phone"
                onClick={(event) => event.stopPropagation()}
              >
                <video
                  ref={videoRef}
                  src={activePreviewCard.videoSrc}
                  className="portfolio-video-phone-screen"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
              </div>
            </div>,
            document.body,
          )
        : null}

      {isMounted && activePreviewCard?.websitePreview
        ? createPortal(
            <div
              className="portfolio-website-overlay"
              onClick={closePreview}
              role="dialog"
              aria-modal="true"
              aria-label={`${activePreviewCard.title} website preview`}
            >
              <div
                className="portfolio-website-frame"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="portfolio-website-scroll">
                  <Image
                    src={activePreviewCard.websitePreview}
                    alt={`${activePreviewCard.title} website homepage`}
                    className="portfolio-website-image"
                    sizes="(max-width: 1020px) 90vw, 1020px"
                    quality={92}
                    priority
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
