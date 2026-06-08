"use client";

import Image from "next/image";
import transformingIndustryBg from "@/src/assets/homepage/transformingIndustryBg.png";
import transformingIndustryLeft from "@/src/assets/homepage/transformingIndustryLeft.png";
import icon5 from "@/src/assets/homepage/TransformingIndustry (5).png";
import icon4 from "@/src/assets/homepage/TransformingIndustry (4).png";
import icon3 from "@/src/assets/homepage/TransformingIndustry (3).png";
import icon2 from "@/src/assets/homepage/TransformingIndustry (2).png";
import icon1 from "@/src/assets/homepage/TransformingIndustry (1).png";

const industryCards = [
  {
    icon: icon5,
    title: "Consulting and Strategy",
    description:
      "Reduce risk with a clear roadmap. We handle use-case validation, platform selection, and architecture to ensure visible MVPs.",
  },
  {
    icon: icon4,
    title: "dApp's & Smart Contracts",
    description:
      "Engineered for scalability. We build robust, secure smart contracts and decentralized applications with rigorous testing.",
  },
  {
    icon: icon3,
    title: "Layer-2 Development",
    description:
      "Increase throughput and lower costs. We implement high-performance L2 solutions to reduce gas fees and latency.",
  },
  {
    icon: icon2,
    title: "Enterprise and Permissioned Networks",
    description:
      "We focus on governance and privacy. Our commitment ensures compliance with the highest standards.",
  },
  {
    icon: icon1,
    title: "Security & Compliance",
    description:
      "We prioritize security in engineering and follow global standards like GDPR and ISOIEC 27001 for your data.",
  },
];

export default function TransformingIndustries() {
  return (
    <section
      aria-label="Transforming industries through blockchain"
      className="relative z-[8] overflow-hidden py-14 text-white sm:py-16 lg:py-20"
      style={{
        backgroundImage: `url(${transformingIndustryBg.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto grid w-full max-w-[1420px] grid-cols-1 items-center gap-8 px-5 sm:px-7 lg:grid-cols-[0.82fr_1.62fr] lg:gap-8 lg:px-10">
        <div className="relative mx-auto flex w-full max-w-[470px] items-center justify-center lg:-ml-28 lg:max-w-[620px]">
          <div
            className=""
          
            aria-hidden="true"
          />
          <Image
            src={transformingIndustryLeft}
            alt="Transforming industries visual"
            className="relative z-[1] mx-auto -translate-y-10 h-auto w-full object-contain lg:-translate-y-12"
            loading="lazy"
            decoding="async"
            priority={false}
          />
        </div>

        <div className="lg:-ml-6">
          <h2 className="text-center text-[34px] font-light leading-tight sm:text-[42px] lg:text-right lg:text-[54px]">
            Transforming Industries
            <br />
            <span className="font-semibold">Through Blockchain</span>
          </h2>

          <p className="mt-4 text-center text-sm leading-relaxed text-white/85 sm:text-base lg:text-right">
            Harness The Power Of Blockchain Technology For Secure And Transparent Financial
            Transactions
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 px-3 sm:grid-cols-2 sm:gap-8 sm:px-2 lg:grid-cols-3 lg:gap-10 lg:px-0">
            {industryCards.map((card, idx) => (
              <article
                key={card.title}
                className={`relative rounded-[14px] border border-white/45 bg-white/[0.01] px-7 py-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/80 hover:bg-white/[0.04] hover:shadow-[0_0_24px_rgba(219,225,255,0.45),0_0_50px_rgba(129,149,255,0.28)] sm:pl-9 lg:min-h-[168px] ${
                  idx === 3 ? "lg:col-start-2" : ""
                }`}
              >
                <Image
                  src={card.icon}
                  alt={card.title}
                  className="absolute -left-9 top-1/2 h-[72px] w-[72px] -translate-y-1/2 rounded-md bg-[#2f2b55]/35 p-2 object-contain"
                  loading="lazy"
                  decoding="async"
                  sizes="56px"
                />
                <h3 className="text-[15px] font-semibold leading-snug text-white">{card.title}</h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-white/78">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
