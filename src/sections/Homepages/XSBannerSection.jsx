"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import XSBannerBannerMarkup from "./XSBannerBannerMarkup";
import "./XSBannerSection.css";

export default function XSBannerSection() {
  const sectionRef = useRef(null);
  const rootRef = useRef(null);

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

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const q = (sel) => root.querySelector(sel);

      const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power3.inOut" } });

      const world = q("#world");
      const hooks = [
        q("#hook1"),
        q("#hook2"),
        q("#hook3"),
        q("#hook4"),
        q("#hook5"),
        q("#hook6"),
        q("#hook7"),
      ];
      const slideStep = 320;

      const typeSearch = q("#type-search");
      const clientTarget = q("#client-target");
      const comps = [q("#comp1"), q("#comp2")];
      const ctDot = q("#ct-dot");
      const ctLine1 = q("#ct-line1");
      const ctLine2 = q("#ct-line2");
      const rankBadge = q("#rank-badge");

      const promptText2 = q("#prompt-text-2");
      const cCards = [q("#c-card1"), q("#c-card2")];
      const viralBadge = q("#viral-badge");

      const bars = [q("#bar1"), q("#bar2"), q("#bar3"), q("#bar4")];
      const cpaVal = q("#cpa-val");
      const roasVal = q("#roas-val");
      const adLine = q("#ad-target-line");
      const roasBadge = q("#roas-badge");
      const adsC1 = q("#ads-content-1");
      const adsC2 = q("#ads-content-2");

      const lStats = root.querySelectorAll(".l-stat");
      const eCards = [q("#lead1"), q("#lead2")];

      const revTotal = q("#rev-total");
      const svgLine = q("#svg-line");
      const svgArea = q("#svg-area");
      const nodes = [q("#n1"), q("#n2"), q("#n3")];
      const revBadge = q("#rev-badge");
      const revC1 = q("#rev-content-1");
      const revC2 = q("#rev-content-2");

      const gCurve = q("#growth-curve");
      const gArea = q("#growth-area");
      const milestones = [q("#m-search"), q("#m-content"), q("#m-ads")];
      const mLabels = root.querySelectorAll(".milestone-label");
      const labelAi = q("#label-ai");
      const peakCore = q("#peak-core");
      const card6 = q("#card-6");

      const sCore = q(".s-core");
      const xsRing = q("#xs-ring");
      const xsRingLabel = q("#xs-ring-label");
      const sLines = root.querySelectorAll(".s-line");
      const sNodes = root.querySelectorAll(".s-node");

      const scans = [q("#scan1"), q("#scan2"), q("#scan3"), q("#scan4"), q("#scan5")];

      function runScanner(index) {
        const el = scans[index];
        if (!el) return;
        gsap.fromTo(el, { top: "-20%", opacity: 0 }, { top: "100%", opacity: 1, duration: 1.4, ease: "power1.inOut" });
        gsap.to(el, { opacity: 0, duration: 0.3, delay: 1.1 });
      }

      let dummyData = { cpa: 42.5, roas: 2.4, rev: 42500 };

      if (!world || hooks.some((el) => !el)) return;

      gsap.set(hooks.slice(1), { autoAlpha: 0, y: 15 });
      gsap.set(hooks[0], { autoAlpha: 0, y: 15 });
      gsap.to(".data-stream", { backgroundPositionX: "100%", duration: 20, ease: "linear", repeat: -1 });

      tl.to({}, { duration: 0.2 });
      tl.to(hooks[0], { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" });

      tl.call(() => runScanner(0));
      if (typeSearch) {
        tl.to(typeSearch, { width: "100%", duration: 1.2, ease: "steps(20)" }, "-=0.2");
        tl.to(typeSearch, { borderRightColor: "transparent", duration: 0.1 });
      }

      if (clientTarget && comps[0] && comps[1] && ctDot && ctLine1 && ctLine2) {
        tl.to(
          clientTarget,
          {
            top: 0,
            borderColor: "rgba(115,121,217,0.8)",
            backgroundColor: "rgba(115,121,217,0.1)",
            duration: 1.2,
            ease: "power4.inOut",
          },
          "leap",
        );
        tl.to(ctDot, { backgroundColor: "#7379D9", duration: 0.6 }, "leap");
        tl.to(ctLine1, { backgroundColor: "rgba(115,121,217,0.6)", duration: 0.6 }, "leap");
        tl.to(
          ctLine2,
          { backgroundColor: "#7379D9", boxShadow: "0 0 10px rgba(115,121,217,0.5)", duration: 0.6 },
          "leap",
        );
        tl.to(comps[0], { top: 54, duration: 1.2, ease: "power4.inOut" }, "leap");
        tl.to(comps[1], { top: 108, duration: 1.2, ease: "power4.inOut" }, "leap");
      }

      if (rankBadge) tl.to(rankBadge, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.out" }, "+=0.2");
      tl.to(hooks[0], { autoAlpha: 0, y: -15, duration: 0.5 }, "+=1.5");

      if (world) tl.to(world, { x: -slideStep * 1, duration: 1.2, ease: "power3.inOut" });
      tl.to(hooks[1], { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" }, "-=0.8");

      tl.call(() => runScanner(1));
      if (promptText2) {
        tl.to(promptText2, { width: "100%", duration: 1.2, ease: "steps(25)" });
        tl.to(promptText2, { borderRightColor: "transparent", duration: 0.1 });
      }
      if (cCards[0] && cCards[1])
        tl.to(cCards, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: "expo.out" });

      if (viralBadge) tl.to(viralBadge, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.out" }, "+=0.2");
      tl.to(hooks[1], { autoAlpha: 0, y: -15, duration: 0.5 }, "+=1.5");

      if (world) tl.to(world, { x: -slideStep * 2, duration: 1.2, ease: "power3.inOut" });
      tl.to(hooks[2], { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" }, "-=0.8");

      tl.call(() => runScanner(2));
      if (cpaVal && roasVal) {
        tl.to(
          dummyData,
          {
            cpa: 18.2,
            roas: 5.8,
            duration: 2,
            ease: "power3.out",
            onUpdate: () => {
              cpaVal.textContent = "$" + dummyData.cpa.toFixed(2);
              roasVal.textContent = dummyData.roas.toFixed(1) + "x";
            },
          },
          "-=0.5",
        );
        tl.to(roasVal, { color: "#7379D9", textShadow: "0 0 10px rgba(115,121,217,0.4)", duration: 0.6 }, "-=1.5");
      }
      if (adLine) tl.to(adLine, { top: "70%", duration: 1.8, ease: "power3.inOut" }, "<");

      if (bars[0]) tl.to(bars[0], { height: "80%", duration: 1 }, "-=1.5");
      if (bars[1]) tl.to(bars[1], { height: "95%", duration: 1 }, "-=1.4");
      if (bars[2]) tl.to(bars[2], { height: "40%", duration: 1 }, "-=1.3");
      if (bars[3]) tl.to(bars[3], { height: "50%", duration: 1 }, "-=1.2");

      if (adsC1 && adsC2) tl.to([adsC1, adsC2], { filter: "blur(4px)", opacity: 0.5, duration: 0.5 }, "+=0.2");
      if (roasBadge) tl.to(roasBadge, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "expo.out" }, "<");

      tl.to(hooks[2], { autoAlpha: 0, y: -15, duration: 0.5 }, "+=1.5");

      if (world) tl.to(world, { x: -slideStep * 3, duration: 1.2, ease: "power3.inOut" });
      tl.to(hooks[3], { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" }, "-=0.8");

      tl.call(() => runScanner(3));
      tl.to(lStats, { color: "#7379D9", innerHTML: "Meeting Booked ✓", duration: 0.4 }, "+=0.8");
      if (eCards[0] && eCards[1])
        tl.to(
          eCards,
          {
            borderColor: "rgba(115,121,217,0.4)",
            backgroundColor: "rgba(115,121,217,0.1)",
            duration: 0.4,
          },
          "<",
        );

      tl.to(hooks[3], { autoAlpha: 0, y: -15, duration: 0.5 }, "+=1.5");

      if (world) tl.to(world, { x: -slideStep * 4, duration: 1.2, ease: "power3.inOut" });
      tl.to(hooks[4], { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" }, "-=0.8");

      tl.call(() => runScanner(4));
      if (svgLine && svgArea) {
        tl.to(svgLine, { strokeDashoffset: 0, duration: 1.8, ease: "power3.inOut" }, "-=0.5");
        tl.to(svgArea, { autoAlpha: 1, duration: 1.2 }, "-=1.2");
      }
      if (nodes[0]) tl.to(nodes, { autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.2, ease: "expo.out" }, "-=1");

      if (revTotal) {
        tl.to(
          dummyData,
          {
            rev: 184500,
            duration: 2,
            ease: "power4.out",
            onUpdate: () => {
              revTotal.textContent = "$" + Math.floor(dummyData.rev).toLocaleString();
            },
          },
          "-=1.8",
        );
        tl.to(revTotal, { color: "#BA0036", textShadow: "0 0 15px rgba(186,0,54,0.5)", duration: 0.6 }, "-=0.8");
      }

      if (revC1 && revC2) tl.to([revC1, revC2], { filter: "blur(4px)", opacity: 0.5, duration: 0.5 }, "+=0.2");
      if (revBadge) tl.to(revBadge, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "expo.out" }, "<");

      tl.to(hooks[4], { autoAlpha: 0, y: -15, duration: 0.5 }, "+=1.5");

      if (world) tl.to(world, { x: -slideStep * 5, duration: 1.2, ease: "power3.inOut" });
      tl.to(hooks[5], { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" }, "-=0.8");

      if (gCurve && gArea) {
        tl.to(gCurve, { strokeDashoffset: 0, duration: 2.2, ease: "power3.inOut" }, "-=0.2");
        tl.to(gArea, { autoAlpha: 1, duration: 1.8 }, "-=1.8");
      }

      tl.to(milestones, { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.5, ease: "expo.out" }, "-=2.0");
      tl.to(mLabels, { autoAlpha: 1, y: -5, duration: 0.4, stagger: 0.5 }, "-=2.0");

      if (labelAi) tl.to(labelAi, { autoAlpha: 1, x: -5, duration: 1, ease: "power2.out" }, "-=0.8");
      if (peakCore) tl.to(peakCore, { autoAlpha: 1, scale: 1, duration: 0.6, ease: "expo.out" }, "-=0.8");

      if (card6)
        tl.to(
          card6,
          {
            boxShadow: "0 0 50px rgba(115,121,217,0.2), inset 0 0 20px rgba(115,121,217,0.1)",
            borderColor: "rgba(115,121,217,0.4)",
            duration: 1.2,
          },
          "-=0.8",
        );

      tl.to(hooks[5], { autoAlpha: 0, y: -15, duration: 0.5 }, "+=2.0");

      if (world) tl.to(world, { x: -slideStep * 6, duration: 1.2, ease: "power3.inOut" });
      tl.to(hooks[6], { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out" }, "-=0.8");

      if (sCore) {
        tl.to(sCore, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "expo.out" });
        tl.to(
          sCore,
          {
            boxShadow: "0 0 60px rgba(255,255,255,0.8), inset 0 0 30px rgba(255,255,255,0.6)",
            duration: 1,
            yoyo: true,
            repeat: 1,
          },
          "+=0.1",
        );
      }

      if (xsRing) tl.to(xsRing, { autoAlpha: 1, scale: 1, duration: 1, ease: "power3.out" }, "-=0.5");
      if (xsRingLabel) tl.to(xsRingLabel, { autoAlpha: 1, y: -5, duration: 0.6, ease: "power2.out" }, "-=0.6");

      tl.to(sLines, { strokeDashoffset: 0, duration: 1.2, stagger: 0.15, ease: "power3.out" }, "-=0.4");

      tl.to(sNodes, { autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: "expo.out" }, "-=0.8");

      tl.to({}, { duration: 5.5 });

      tl.to([hooks[6], world], { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" });

      tl.set(world, { x: 0 });
      tl.set(hooks, { autoAlpha: 0, y: 15 });

      if (typeSearch) tl.set(typeSearch, { width: "0%", borderRightColor: "#7379D9" });
      if (clientTarget)
        tl.set(clientTarget, {
          top: 108,
          borderColor: "rgba(255,255,255,0.05)",
          backgroundColor: "rgba(255,255,255,0.02)",
        });
      if (ctDot) tl.set(ctDot, { backgroundColor: "rgba(255,255,255,0.5)" });
      if (ctLine1) tl.set(ctLine1, { backgroundColor: "rgba(255,255,255,0.1)" });
      if (ctLine2)
        tl.set(ctLine2, { backgroundColor: "rgba(255,255,255,0.1)", boxShadow: "none" });
      if (comps[0]) tl.set(comps[0], { top: 0 });
      if (comps[1]) tl.set(comps[1], { top: 54 });
      if (rankBadge) tl.set(rankBadge, { autoAlpha: 0, scale: 0.8 });

      if (promptText2) tl.set(promptText2, { width: "0%", borderRightColor: "#7379D9" });
      if (cCards[0]) tl.set(cCards, { autoAlpha: 0, scale: 0.95 });
      if (viralBadge) tl.set(viralBadge, { autoAlpha: 0, scale: 0.8 });

      dummyData = { cpa: 42.5, roas: 2.4, rev: 42500 };
      if (cpaVal) cpaVal.textContent = "$42.50";
      if (roasVal) roasVal.textContent = "2.4x";
      if (revTotal) revTotal.textContent = "$42,500";
      if (roasVal) tl.set(roasVal, { color: "#fff", textShadow: "none" });
      if (adLine) tl.set(adLine, { top: "40%" });
      if (bars[0]) tl.set(bars[0], { height: "30%" });
      if (bars[1]) tl.set(bars[1], { height: "60%" });
      if (bars[2]) tl.set(bars[2], { height: "45%" });
      if (bars[3]) tl.set(bars[3], { height: "80%" });
      if (adsC1 && adsC2) tl.set([adsC1, adsC2], { filter: "blur(0px)", opacity: 1 });
      if (roasBadge) tl.set(roasBadge, { autoAlpha: 0, scale: 0.8 });

      tl.set(lStats, { color: "#9ca3af", innerHTML: "Analyzing..." });
      if (eCards[0])
        tl.set(eCards, { borderColor: "rgba(255,255,255,0.05)", backgroundColor: "transparent" });

      if (svgLine) tl.set(svgLine, { strokeDashoffset: 200 });
      if (svgArea) tl.set(svgArea, { autoAlpha: 0 });
      tl.set(nodes, { autoAlpha: 0, scale: 0 });
      if (revTotal) tl.set(revTotal, { color: "#fff", textShadow: "none" });
      if (revC1 && revC2) tl.set([revC1, revC2], { filter: "blur(0px)", opacity: 1 });
      if (revBadge) tl.set(revBadge, { autoAlpha: 0, scale: 0.8 });

      if (gCurve) tl.set(gCurve, { strokeDashoffset: 200 });
      if (gArea) tl.set(gArea, { autoAlpha: 0 });
      tl.set(milestones, { autoAlpha: 0, scale: 0 });
      tl.set(mLabels, { autoAlpha: 0, y: 0 });
      if (labelAi) tl.set(labelAi, { autoAlpha: 0, x: 0 });
      if (peakCore) tl.set(peakCore, { autoAlpha: 0, scale: 0 });
      if (card6)
        tl.set(card6, {
          boxShadow: "0 25px 50px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.05)",
          borderColor: "rgba(255, 255, 255, 0.06)",
        });

      if (sCore)
        tl.set(sCore, {
          autoAlpha: 0,
          scale: 0.5,
          boxShadow: "0 0 40px rgba(186,0,54,0.4), inset 0 0 20px rgba(255,255,255,0.3)",
        });
      if (xsRing) tl.set(xsRing, { autoAlpha: 0, scale: 0.5 });
      if (xsRingLabel) tl.set(xsRingLabel, { autoAlpha: 0, y: 0 });
      tl.set(sLines, { strokeDashoffset: 120 });
      tl.set(sNodes, { autoAlpha: 0, scale: 0.8 });

      if (world) tl.to(world, { autoAlpha: 1, duration: 0.6, ease: "power2.inOut" });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="AI-powered marketing"
      className="landing-section-height landing-sticky-desktop landing-parallax-scroll relative z-[8] bg-black py-14 sm:py-16 lg:py-20"
    >
      <div ref={rootRef} className="xs-banner-root mx-auto w-full max-w-[1120px] px-5 sm:px-7 lg:px-10">
        <XSBannerBannerMarkup />
      </div>
    </section>
  );
}
