"use client";

import Image from "next/image";
import CommonButton from "@/src/components/CommonButton";
import beyondBuilding1 from "@/src/assets/homepage/beyondbuilding1 (1).png";
import beyondBuilding2 from "@/src/assets/homepage/beyondbuilding1 (2).png";
import beyondBuilding3 from "@/src/assets/homepage/beyondbuilding1 (3).png";
import beyondBuilding4 from "@/src/assets/homepage/beyondbuilding1 (4).png";

const transformItems = [
  {
    title: "Empower Your Business with Mobile Apps",
    description:
      "Put complete control and accessibility right at your fingertips.",
    icon: beyondBuilding1,
  },
  {
    title: "Greater Control Over Your Platform",
    description:
      "Manage operations efficiently with full control through your app.",
    icon: beyondBuilding2,
  },
  {
    title: "Data-Driven Insights for Smarter Decisions",
    description:
      "Leverage powerful analytics to make informed and strategic choices.",
    icon: beyondBuilding3,
  },
  {
    title: "Streamline Planning and Seamless Execution",
    description:
      "Streamline processes for better planning and effective implementation.",
    icon: beyondBuilding4,
  },
];

export default function BusinessTransformationSolutions() {
  return (
    <section
      className="landing-section-height landing-sticky-desktop relative z-1 box-border w-full min-w-0 max-w-none bg-[#f4f4f4] py-4 text-[#1e1e1e] sm:py-5 lg:py-3"
      aria-label="Business transformation solutions"
    >
      <div
        className="mx-auto flex w-full max-w-[1300px] flex-col justify-start gap-3 px-3.5 pb-3 pt-8 sm:gap-3 sm:px-5 sm:pb-4 sm:pt-10 lg:max-w-[1100px] lg:gap-4 lg:px-8 lg:pb-5 lg:pt-12 2xl:max-w-[1300px]"
        style={{ minHeight: "calc(100svh - var(--landing-navbar-height))" }}
      >
        <p className="text-center text-2xl leading-tight font-extralight text-[#2b2b2b] sm:text-3xl md:text-4xl lg:text-5xl">
          Beyond Building
        </p>
        <h2 className="text-center text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
          We Transform Businesses
        </h2>

        {/*
          Line color via gap-px: dividers are full height/width with no “short” verticals.
          Outer 1px frame: p-px on the line-colored wrapper.
        */}
        <div className="mt-1 box-border bg-[#d7d7d7] p-px sm:mt-1 lg:mt-2">
          <ul className="m-0 grid list-none grid-cols-1 gap-px p-0 sm:grid-cols-2 xl:grid-cols-4">
            {transformItems.map((item) => (
              <li
                key={item.title}
                className="bg-[#f4f4f4] p-4 sm:p-4.5 md:min-h-[170px] md:px-4.5 md:py-4.5 lg:min-h-[158px] lg:px-4.5 lg:py-4.5"
              >
                <Image
                  src={item.icon}
                  alt={item.title}
                  className="mb-3 h-10 w-10 object-contain sm:mb-3.5 sm:h-12 sm:w-12"
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 640px) 48px, 40px"
                />
                <h3 className="text-base font-bold leading-snug sm:text-[17px] md:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#3f3f3f] sm:mt-3 sm:text-[15px] md:text-base">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div
          id="business-build-button-anchor"
          className="mt-7 flex shrink-0 justify-center pb-2 pt-1 sm:mt-8 sm:pb-2.5 md:mt-9 md:pb-3 lg:mt-10 lg:pb-3"
        >
          <CommonButton text="Build With Us" />
        </div>
      </div>
    </section>
  );
}
