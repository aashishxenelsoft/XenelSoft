"use client";

import { useState } from "react";
import Image from "next/image";
import "./WorkShowcaseOrbitSection.css";
import swornIcon from "@/src/assets/homepage/sworn.png";
import findThatCricketIcon from "@/src/assets/homepage/find_that_cricket.png";
import ridextraIcon from "@/src/assets/homepage/ridextra.png";
import madadIcon from "@/src/assets/homepage/madad.png";
import swornPreview from "@/src/assets/homepage/swornimage.png";
import findThatCricketPreview from "@/src/assets/homepage/findthatcricketimage.png";
import ridextraPreview from "@/src/assets/homepage/ridextraimage.png";
import madadPreview from "@/src/assets/homepage/madadimage.png";
import qesIcon from "@/src/assets/homepage/qes.png";
import qesPreview from "@/src/assets/homepage/qesimage.png";
import furboticsIcon from "@/src/assets/homepage/furbotics.png";
import furboticsPreview from "@/src/assets/homepage/furboticsimage.png";
import nottawordIcon from "@/src/assets/homepage/nottaword.png";
import nottawordPreview from "@/src/assets/homepage/nottawordimage.png";
import qes2Icon from "@/src/assets/homepage/qes2.png";
import qes2Preview from "@/src/assets/homepage/qes2image.png";
import beaverIcon from "@/src/assets/homepage/beaver.png";
import beaverPreview from "@/src/assets/homepage/beaverimage.png";
import gogowashIcon from "@/src/assets/homepage/gogowash.png";
import gogowashPreview from "@/src/assets/homepage/gogowashimage.png";
import livingpodIcon from "@/src/assets/homepage/livingpod.png";
import livingpodPreview from "@/src/assets/homepage/livingpodimage.png";
import juperraIcon from "@/src/assets/homepage/juperra.png";
import juperraPreview from "@/src/assets/homepage/juperraimage.png";

const showcaseCards = [
  {
    title: "SWORN",
    brandWord: "Sworn",
    description:
      " is a goal-based social accountability platform built to help you stay consistent and actually finish what you start.",
    icon: swornIcon,
    accent: "#FFC107",
    previewImage: swornPreview,
    brandColor: "#FFC107",
  },
  {
    title: "FindThatCricket",
    brandWord: "FindThatCricket",
    description:
      " is an intelligent mobile application designed to help users quickly and accurately locate cricket infestations using real-time audio detection technology.",
    icon: findThatCricketIcon,
    accent: "#2962FF",
    previewImage: findThatCricketPreview,
    brandColor: "#2962FF",
  },
  {
    title: "RideXtra",
    brandWord: "RideXtra",
    description:
      " application is a smart, reliable mobility platform designed to connect riders with verified drivers in real time",
    icon: ridextraIcon,
    accent: "#FFAB00",
    previewImage: ridextraPreview,
    brandColor: "#FFAB00",
  },
  {
    title: "Madad",
    brandWord: "Madad",
    description:
      " application helps to get trusted medical check-ups at home—anytime, at your convenience",
    icon: madadIcon,
    accent: "#E91E63",
    previewImage: madadPreview,
    brandColor: "#E91E63",
  },
  {
    title: "QES ACADEMY",
    brandWord: "QES ACADEMY",
    description:
      " offers programs that are designed to empower learners at every stage, whether you're looking to upskill or shift careers",
    icon: qesIcon,
    accent: "#f2b84b",
    previewImage: qesPreview,
    brandColor: "#f2b84b",
  },
  {
    title: "Furbotics",
    hideTitle: true,
    brandWord: "Furbotics",
    description:
      "  specialises in selling pet machines designed to make pet care easier and more convenient.",
    icon: furboticsIcon,
    accent: "#7b5cff",
    brandColor: "#7b5cff",
    previewImage: furboticsPreview,
  },
  {
    title: "NottaWord",
    brandWord: "NottaWord",
    description:
      " platform aims to support the growing demand for creative, community that encourage playing with words.",
    icon: nottawordIcon,
    accent: "#14b8a6",
    brandColor: "#14b8a6",
    previewImage: nottawordPreview,
  },
  {
    title: "QES Mains",
    brandWord: "Qes Mains",
    description: " specialize in delivering comprehensive business compliance solutions",
    icon: qes2Icon,
    accent: "#0d3b66",
    brandColor: "#0d3b66",
    previewImage: qes2Preview,
  },
  {
    title: "Beaver Energy",
    brandWord: "Beaver Energy",
    description:
      " is a trusted solutions provider headquartered in Singapore. They deliver innovative self-service machines for modern environments.",
    icon: beaverIcon,
    accent: "#2196f3",
    brandColor: "#2196f3",
    previewImage: beaverPreview,
  },
  {
    title: "GoGoWash",
    brandWord: "GoGoWash",
    description:
      " is Singapore's first 24/7 one-stop hub for pets, making pet care convenient, stress-free, and always available when you need it.",
    icon: gogowashIcon,
    accent: "#5dade2",
    brandColor: "#5dade2",
    previewImage: gogowashPreview,
  },
  {
    title: "LivingPod",
    brandWord: "LivingPod",
    description:
      " is a dedicated platform for the creative community to escape the noise of traditional social media.",
    icon: livingpodIcon,
    accent: "#ff9800",
    previewImage: livingpodPreview,
    brandColor: "#ff9800",
  },
  {
    title: "JUPERRA",
    brandWord: "JUPERRA",
    description:
      " helps families find and choose caregivers that fit their needs, while allowing caregivers to manage their availability and rates.",
    icon: juperraIcon,
    accent: "#0d9488",
    previewImage: juperraPreview,
    brandColor: "#0d9488",
  },
];

export default function WorkShowcaseOrbitSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalCards = showcaseCards.length;

  const getWrappedIndex = (index) => (index + totalCards) % totalCards;

  const getRelativePosition = (index) => {
    let diff = index - activeIndex;
    if (diff > totalCards / 2) diff -= totalCards;
    if (diff < -totalCards / 2) diff += totalCards;
    return diff;
  };

  const getSlotClass = (index) => {
    const relative = getRelativePosition(index);
    if (relative === 0) return "is-center";
    if (relative === -1) return "is-left";
    if (relative === 1) return "is-right";
    if (relative === -2) return "is-mid-left";
    if (relative === 2) return "is-mid-right";
    if (relative === -3) return "is-bottom-left";
    if (relative === 3) return "is-bottom-right";
    return "is-bottom-center";
  };

  const rotateLeft = () => {
    setActiveIndex((previous) => getWrappedIndex(previous - 1));
  };

  const rotateRight = () => {
    setActiveIndex((previous) => getWrappedIndex(previous + 1));
  };

  return (
    <section className="work-showcase-section" aria-label="A showcase of work">
      <div className="work-showcase-container">
        <h2 className="work-showcase-title">
          <span>A Showcase Of Work</span>
          <span>That Speaks For Itself</span>
        </h2>

        <div className="work-showcase-viewport">
          <button
            type="button"
            className="work-showcase-tap work-showcase-tap--left"
            onClick={rotateRight}
            aria-label="Pan showcase left"
          />
          <button
            type="button"
            className="work-showcase-tap work-showcase-tap--right"
            onClick={rotateLeft}
            aria-label="Pan showcase right"
          />

          <div className="work-showcase-track">
            {showcaseCards.map((card, index) => {
              const slotClass = getSlotClass(index);
              const isFeatured =
                slotClass === "is-left" || slotClass === "is-center" || slotClass === "is-right";

              return (
                <div key={card.title} className={`work-showcase-slot ${slotClass}`}>
                  {isFeatured ? (
                    <article
                      className={`work-showcase-card${card.previewImage ? " work-showcase-card--mockups" : ""}`}
                      style={{ "--card-accent": card.accent }}
                    >
                      <div
                        className={`work-showcase-card-brand${card.hideTitle ? " work-showcase-card-brand--icon-only" : ""}`}
                      >
                        <Image
                          src={card.icon}
                          alt={card.title}
                          width={card.hideTitle ? 220 : 34}
                          height={card.hideTitle ? 48 : 34}
                          className={`work-showcase-card-icon${card.hideTitle ? " work-showcase-card-icon--wordmark" : ""}`}
                        />
                        {!card.hideTitle ? <h3>{card.title}</h3> : null}
                      </div>

                      <p>
                        {card.brandWord ? (
                          <>
                            <span className="work-showcase-card-lead" style={{ color: card.brandColor }}>
                              {card.brandWord}
                            </span>
                            {card.description}
                          </>
                        ) : (
                          card.description
                        )}
                      </p>

                      <div
                        className={`work-showcase-card-preview${card.previewImage ? " work-showcase-card-preview--mockups" : ""}`}
                        aria-hidden="true"
                      >
                        {card.previewImage ? (
                          <Image
                            src={card.previewImage}
                            alt=""
                            width={280}
                            height={180}
                            className="work-showcase-card-preview-mockups"
                          />
                        ) : null}
                      </div>
                    </article>
                  ) : (
                    <article className="work-showcase-card work-showcase-card-placeholder" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
