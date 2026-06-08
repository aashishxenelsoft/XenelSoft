"use client";

import Button from "@/src/components/button";

export default function HeroSection() {
  return (
    <section
      className="HeroSection landing-section-height relative overflow-hidden bg-black text-white"
      aria-label="AI powered digital innovation services"
    >
      <div
        className="absolute inset-y-0 right-0 w-[72%] overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent_0%,transparent_12%,rgba(255,255,255,0.35)_38%,rgba(255,255,255,0.92)_58%,white_74%)] [mask-image:linear-gradient(to_right,transparent_0%,transparent_12%,rgba(255,255,255,0.35)_38%,rgba(255,255,255,0.92)_58%,white_74%)] [-webkit-mask-size:100%_100%] [mask-size:100%_100%] [-webkit-mask-repeat:no-repeat] [mask-repeat:no-repeat]"
        aria-hidden="true"
      >
        <video
          src="/api/hero-bg-video"
          className="h-full w-full object-cover object-center"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </div>

      <div className="absolute inset-0 bg-black/24" />
      <div className="absolute inset-y-0 left-0 w-[54%] max-w-none bg-[linear-gradient(to_right,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.36)_52%,rgba(0,0,0,0.08)_82%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-y-0 left-[28%] w-[42%] -translate-x-[8%] bg-linear-to-r from-black/22 via-transparent to-transparent blur-[28px]" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/26 via-transparent to-black/5 lg:via-transparent lg:to-transparent" />

      <div className="landing-section-height relative mx-auto flex w-full max-w-[1300px] flex-col items-center justify-start px-4 pt-[max(5rem,12svh)] pb-10 sm:px-6 sm:pt-[max(5.5rem,14svh)] lg:max-w-[1100px] lg:items-start lg:justify-start lg:px-5 lg:pb-0 lg:pt-[clamp(130px,24vh,240px)] 2xl:max-w-[1300px]">
        <div className="w-full max-w-[min(100%,38rem)] text-center lg:max-w-[660px] lg:text-left">
          <h1 className="text-[clamp(1.75rem,5.2vw,2.15rem)] font-bold leading-[1.12] tracking-[-0.02em] sm:text-[2.45rem] lg:text-[48px] xl:text-[52px]">
            Building The Future Of
            <br />
            Digital Innovation With AI
          </h1>

          <p className="mx-auto mt-4 max-w-[36rem] text-[0.9375rem] leading-[1.55] text-white/82 sm:mt-5 sm:text-base lg:mx-0 lg:mt-3.5 lg:max-w-[580px] lg:text-[16px] lg:leading-[1.58] xl:text-[17px]">
            Xenelsoft Technologies designs secure, scalable digital solutions by
            combining robust architecture, data-driven strategies, and advanced
            AI capabilities, helping businesses transform ideas into reliable,
            high-performance systems.
          </p>

          <div className="mt-6 flex justify-center sm:mt-7 lg:justify-start">
            <Button text="Talk To Our Experts" />
          </div>
        </div>
      </div>
    </section>
  );
}
