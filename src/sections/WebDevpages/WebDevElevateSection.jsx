"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import xploreIcon from "@/src/assets/homepage/xplore.png";
import engageIcon from "@/src/assets/homepage/engage.png";
import elevateIcon from "@/src/assets/homepage/elevate.png";
import supportIcon from "@/src/assets/homepage/support.png";
import offsetIcon from "@/src/assets/homepage/offset.png";
import trackIcon from "@/src/assets/homepage/track.png";
import xploreImage from "@/src/assets/homepage/xplore_image.jpg";
import engageImage from "@/src/assets/homepage/engage_image.jpg";
import elevateImage from "@/src/assets/homepage/elevate_image.jpg";
import supportImage from "@/src/assets/homepage/support_image.jpg";
import offsetImage from "@/src/assets/homepage/offset_image.jpg";
import trackImage from "@/src/assets/homepage/track_image.jpg";
import "./WebDevElevateSection.css";

const ICON_SEQUENCE = ["support", "offset", "track", "elevate", "engage", "xplore"];
const STEP_INTERVAL_MS = 2800;

const PILL_IMAGES = {
  xplore: xploreImage,
  engage: engageImage,
  elevate: elevateImage,
  support: supportImage,
  offset: offsetImage,
  track: trackImage,
};

function FeatureIcon({ src, alt, id, iconRef }) {
  return (
    <div ref={iconRef} className={`webdev-elevate-icon webdev-elevate-icon--${id}`}>
      <Image
        src={src}
        alt={alt}
        className="webdev-elevate-icon-img"
        width={40}
        height={40}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

const xploreFeature = {
  id: "xplore",
  title: "Xplore",
  description:
    "Xplore our innovative website design & development offerings, designed to open new doors and create opportunities for your business",
  icon: xploreIcon,
};

const engageFeature = {
  id: "engage",
  title: "Engage",
  description:
    "Xplore our innovative website design & development offerings, designed to open new doors and create opportunities for your business",
  icon: engageIcon,
};

const elevateFeature = {
  id: "elevate",
  title: "Elevate",
  description:
    "Raising the standard of your website's design, performance, and user experience with our expert web developers.",
  icon: elevateIcon,
};

const supportFeature = {
  id: "support",
  title: "Support",
  description:
    "Providing ongoing maintenance to keep your website functioning properly, backed by our trusted top website development agency.",
  icon: supportIcon,
};

const offsetFeature = {
  id: "offset",
  title: "Offset",
  description:
    "Balancing server load and performance with effective web optimization techniques, powered by our expert top website development agency.",
  icon: offsetIcon,
};

const trackFeature = {
  id: "track",
  title: "Track",
  description:
    "Monitoring performance & user interactions for improvement, backed by our professional website design and development services.",
  icon: trackIcon,
};

function FeatureItem({ feature, side, iconRef }) {
  return (
    <article className={`webdev-elevate-item webdev-elevate-item--${side} webdev-elevate-item--${feature.id}`}>
      {side === "left" ? (
        <>
          <div className="webdev-elevate-copy">
            <h3 className="webdev-elevate-item-title">{feature.title}</h3>
            <p className="webdev-elevate-item-description">{feature.description}</p>
          </div>
          <FeatureIcon src={feature.icon} alt={feature.title} id={feature.id} iconRef={iconRef} />
        </>
      ) : (
        <>
          <FeatureIcon src={feature.icon} alt={feature.title} id={feature.id} iconRef={iconRef} />
          <div className="webdev-elevate-copy">
            <h3 className="webdev-elevate-item-title">{feature.title}</h3>
            <p className="webdev-elevate-item-description">{feature.description}</p>
          </div>
        </>
      )}
    </article>
  );
}

function CenterPill({ activeIconId }) {
  return (
    <div className="webdev-elevate-center-pill" aria-hidden="true">
      <div className="webdev-elevate-center-glow" />
      <div className="webdev-elevate-center-media">
        {Object.entries(PILL_IMAGES).map(([id, src]) => (
          <Image
            key={id}
            src={src}
            alt=""
            fill
            sizes="(max-width: 768px) 320px, 340px"
            className={`webdev-elevate-center-image${id === activeIconId ? " is-active" : ""}`}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}

export default function WebDevElevateSection() {
  const rowsRef = useRef(null);
  const iconRefs = useRef({});
  const [activeStep, setActiveStep] = useState(0);
  const [ringPos, setRingPos] = useState({ x: 0, y: 0, ready: false });

  const activeIconId = ICON_SEQUENCE[activeStep];

  const setIconRef = useCallback(
    (id) => (node) => {
      if (node) {
        iconRefs.current[id] = node;
      }
    },
    [],
  );

  const updateRingPosition = useCallback(() => {
    const container = rowsRef.current;
    const icon = iconRefs.current[activeIconId];

    if (!container || !icon) return;

    const containerRect = container.getBoundingClientRect();
    const iconRect = icon.getBoundingClientRect();

    setRingPos({
      x: iconRect.left - containerRect.left,
      y: iconRect.top - containerRect.top,
      ready: true,
    });
  }, [activeIconId]);

  useEffect(() => {
    updateRingPosition();
    const rafId = window.requestAnimationFrame(updateRingPosition);

    return () => window.cancelAnimationFrame(rafId);
  }, [activeStep, updateRingPosition]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onResize = () => updateRingPosition();
    window.addEventListener("resize", onResize);

    if (mediaQuery.matches) {
      setRingPos((prev) => ({ ...prev, ready: true }));
      return () => window.removeEventListener("resize", onResize);
    }

    const intervalId = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % ICON_SEQUENCE.length);
    }, STEP_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener("resize", onResize);
    };
  }, [updateRingPosition]);

  return (
    <section className="webdev-elevate-section" aria-labelledby="webdev-elevate-heading">
      <div className="webdev-elevate-container">
        <h2 id="webdev-elevate-heading" className="webdev-elevate-title">
          Let&apos;s Start With Us To Eelevate
        </h2>

        <div className="webdev-elevate-rows" ref={rowsRef}>
          <div
            className="webdev-elevate-active-ring"
            style={{
              transform: `translate(${ringPos.x}px, ${ringPos.y}px)`,
              opacity: ringPos.ready ? 1 : 0,
            }}
            aria-hidden="true"
          />

          <div className="webdev-elevate-row webdev-elevate-row--top">
            <FeatureItem feature={xploreFeature} side="left" iconRef={setIconRef("xplore")} />
            <FeatureItem feature={supportFeature} side="right" iconRef={setIconRef("support")} />
          </div>

          <div className="webdev-elevate-row webdev-elevate-row--middle">
            <FeatureItem feature={engageFeature} side="left" iconRef={setIconRef("engage")} />
            <CenterPill activeIconId={activeIconId} />
            <FeatureItem feature={offsetFeature} side="right" iconRef={setIconRef("offset")} />
          </div>

          <div className="webdev-elevate-row webdev-elevate-row--bottom">
            <FeatureItem feature={elevateFeature} side="left" iconRef={setIconRef("elevate")} />
            <FeatureItem feature={trackFeature} side="right" iconRef={setIconRef("track")} />
          </div>
        </div>
      </div>
    </section>
  );
}
