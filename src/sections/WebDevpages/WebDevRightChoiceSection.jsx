import Image from "next/image";
import "./WebDevRightChoiceSection.css";
import ourSuccessSpeaksIcon from "@/src/assets/homepage/our_success_speaks.png";
import dedicatedTeamIcon from "@/src/assets/homepage/dedicated_team.png";
import onTimeDeliveryIcon from "@/src/assets/homepage/on_time_delivery.png";
import commitmentToQualityIcon from "@/src/assets/homepage/commitment_to_quality.png";
import resultsThatMatterIcon from "@/src/assets/homepage/results_that_matter.png";
import awardWinningServiceIcon from "@/src/assets/homepage/award_winning_service.png";
import provenExpertiseIcon from "@/src/assets/homepage/proven_expertise.png";
import scalabilityAndFlexibilityIcon from "@/src/assets/homepage/scalablity_and_flexiblity.png";

const RIGHT_CHOICE_CARDS = [
  {
    id: "success",
    icon: ourSuccessSpeaksIcon,
    title: "Our Success Speaks",
    description:
      "We deliver high-quality, outcome-focused websites that exceed expectations, proven by our track record across industries.",
  },
  {
    id: "team",
    icon: dedicatedTeamIcon,
    title: "Dedicated Team",
    description:
      "Our team of developers, designers, and strategists collaborate to create customized, user-friendly solutions that meet your needs.",
  },
  {
    id: "delivery",
    icon: onTimeDeliveryIcon,
    title: "On-Time Delivery",
    description:
      "We respect your time and always ensure that your website is delivered on schedule, with no delays or compromises in quality.",
  },
  {
    id: "quality",
    icon: commitmentToQualityIcon,
    title: "Commitment to Quality",
    description:
      "We are committed to delivering top quality with attention to detail and excellence, earning industry recognition and client trust.",
  },
  {
    id: "results",
    icon: resultsThatMatterIcon,
    title: "Results That Matter",
    description:
      "We focus on delivering results that fuel growth. Our websites are designed to increase your online presence, generating more sales & conversions.",
  },
  {
    id: "awards",
    icon: awardWinningServiceIcon,
    title: "Award-Winning Services",
    description:
      "Recognized for excellence, our services are backed by industry awards that reflect our commitment to quality and customer satisfaction.",
  },
  {
    id: "expertise",
    icon: provenExpertiseIcon,
    title: "Proven Expertise",
    description:
      "With 10+ years of experience in our services & a strong portfolio, we deliver results that speak for themselves. Our team handles any challenge.",
  },
  {
    id: "scalability",
    icon: scalabilityAndFlexibilityIcon,
    title: "Scalability and Flexibility",
    description:
      "We design websites that grow with your business, providing you with the flexibility to adapt as your company's needs evolve.",
  },
];

export default function WebDevRightChoiceSection() {
  return (
    <section className="webdev-right-choice-section" aria-labelledby="webdev-right-choice-heading">
      <div className="webdev-right-choice-container">
        <header className="webdev-right-choice-header">
          <h2 id="webdev-right-choice-heading" className="webdev-right-choice-title">
            Why We&apos;re The Right Choice?
          </h2>
          <p className="webdev-right-choice-subtitle">
            We&apos;re Awarded as Best Website Development Company for What We Do:
          </p>
        </header>

        <div className="webdev-right-choice-grid">
          {RIGHT_CHOICE_CARDS.map((card) => (
            <article key={card.id} className="webdev-right-choice-card">
              <div className="webdev-right-choice-icon-wrap">
                <Image
                  src={card.icon}
                  alt=""
                  width={26}
                  height={26}
                  className="webdev-right-choice-icon"
                />
              </div>
              <h3 className="webdev-right-choice-card-title">{card.title}</h3>
              <p className="webdev-right-choice-card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
