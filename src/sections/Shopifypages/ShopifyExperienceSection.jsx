import Image from "next/image";
import Link from "next/link";
import cardIcon1 from "@/src/assets/homepage/card_1.png";
import cardIcon2 from "@/src/assets/homepage/card_2.png";
import cardIcon3 from "@/src/assets/homepage/card_3.png";
import cardIcon4 from "@/src/assets/homepage/card_4.png";
import cardIcon5 from "@/src/assets/homepage/card_5.png";
import cardIcon6 from "@/src/assets/homepage/card_6.png";
import "./ShopifyExperienceSection.css";

const EXPERIENCE_CARDS = [
  {
    id: "expertise",
    icon: cardIcon1,
    title: "10+ Years Of Expertise",
    description:
      "With more than ten years of experience, we've honed our skills across various projects, perfecting the craft of delivering excellence.",
  },
  {
    id: "projects",
    icon: cardIcon2,
    title: "100+ Accomplished Projects",
    description:
      "Having successfully completed 100+ projects, we bring exceptional skills and dedication to every task, delivering quality outcomes that exceed expectations.",
  },
  {
    id: "solutions",
    icon: cardIcon3,
    title: "360° Solutions",
    description:
      "From website development to branding, marketing, and creative strategies, we provide all-around services to increase your business growth.",
  },
  {
    id: "communication",
    icon: cardIcon4,
    title: "Consistent And Clear Communication",
    description:
      "We prioritize keeping you updated at all stages, maintaining over 99% client engagement and delivering clarity in all our interactions.",
  },
  {
    id: "sop",
    icon: cardIcon5,
    title: "Standard Operating Procedures (SOP)",
    description:
      "Our well-defined processes ensure smooth project execution and effective management, delivering results without complications.",
  },
  {
    id: "partnership",
    icon: cardIcon6,
    title: "Transparent And Collaborative Partnership",
    description:
      "Over 90% of our clients commend our honesty. As the best Shopify development company, we guide you through each phase with clarity & dedication.",
  },
];

export default function ShopifyExperienceSection() {
  return (
    <section className="shopify-experience-section" aria-labelledby="shopify-experience-heading">
      <div className="shopify-experience-container">
        <h2 id="shopify-experience-heading" className="shopify-experience-title">
          Experience, Expertise, Excellence
        </h2>
        <p className="shopify-experience-lead">
          Our journey of experience and expertise leads to excellence in every project.
        </p>

        <div className="shopify-experience-scroll-wrap">
          <div className="shopify-experience-scroll" role="list">
            {EXPERIENCE_CARDS.map((card) => (
              <article key={card.id} className="shopify-experience-card" role="listitem">
                <Image
                  src={card.icon}
                  alt=""
                  width={56}
                  height={56}
                  className="shopify-experience-card-icon"
                />
                <h3 className="shopify-experience-card-title">{card.title}</h3>
                <p className="shopify-experience-card-desc">{card.description}</p>
              </article>
            ))}
          </div>
        </div>

        <Link href="/contact-us" className="shopify-experience-cta">
          <span>Start Your Journey With Us</span>
          <span className="shopify-experience-cta-arrow" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
