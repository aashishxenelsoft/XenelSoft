"use client";

import { useState } from "react";
import "./TailoredServicesSection.css";
import artificialIntelligenceIcon from "@/src/assets/homepage/artificial_intelligence.png";
import appDevelopmentIcon from "@/src/assets/homepage/app_development.png";
import websitesIcon from "@/src/assets/homepage/websites.png";
import productDevelopmentIcon from "@/src/assets/homepage/product_development.png";
import softwareDevelopmentIcon from "@/src/assets/homepage/software_development.png";
import gameDevelopmentIcon from "@/src/assets/homepage/game_development.png";
import digitalMarketingIcon from "@/src/assets/homepage/digital_marketing.png";
import staffingIcon from "@/src/assets/homepage/staffing.png";
import blockchainIcon from "@/src/assets/homepage/blockchain.png";
import itSourcingIcon from "@/src/assets/homepage/IT_Sourcing.png";
import testingIcon from "@/src/assets/homepage/Testing.png";
import consultancyIcon from "@/src/assets/homepage/cosulting.png";

const services = [
  {
    title: "Artificial Intelligence",
    description:
      "Use AI tools to boost efficiency. Advanced AI solutions lower gas fees and latency, enhancing user experience.",
    icon: artificialIntelligenceIcon,
  },
  {
    title: "App Development",
    description:
      "Use advanced technology to enhance app development. Incorporating top frameworks helps streamline processes for a better user experience.",
    icon: appDevelopmentIcon,
  },
  {
    title: "Websites",
    description:
      "Explore web development with cutting-edge technologies. Modern practices help create faster, responsive websites that boost user engagement.",
    icon: websitesIcon,
  },
  {
    title: "Product Development",
    description:
      "Use innovative technology to enhance product development. Embrace solutions to optimize workflows and user satisfaction.",
    icon: productDevelopmentIcon,
  },
  {
    title: "Software Development",
    description:
      "Use advanced development tools to enhance efficiency. Businesses can reduce gas fees and latency for a better user experience.",
    icon: softwareDevelopmentIcon,
  },
  {
    title: "Game Development",
    description:
      "AI tools in game development boost productivity. Innovative technologies lower costs and enhance performance, leading to a more seamless gaming experience.",
    icon: gameDevelopmentIcon,
  },
  {
    title: "Digital Marketing",
    description:
      "Elevate your brand with data-driven strategies. Maximize ROI through targeted campaigns and personalized content.",
    icon: digitalMarketingIcon,
  },
  {
    title: "Staffing",
    description:
      "Support continues post-launch with updates and monitoring. We offer flexible solutions to keep your website optimal.",
    icon: staffingIcon,
  },
  {
    title: "Blockchain",
    description:
      "Leverage blockchain technology to enhance operational efficiency. Implementing Layer 2 solutions can significantly reduce fees, leading to an improved user experience.",
    icon: blockchainIcon,
  },
  {
    title: "IT Outsourcing",
    description:
      "Optimize your IT infrastructure with expert outsourcing. Focus on core business functions while we handle your technology needs, ensuring efficiency.",
    icon: itSourcingIcon,
  },
  {
    title: "Testing",
    description:
      "Ensure peak performance through rigorous QA. Employing automated testing loops guarantees a seamless and reliable user experience.",
    icon: testingIcon,
  },
  {
    title: "Consultancy",
    description:
      "Our consultancy services aim to harness AI for improved efficiency. We focus on strategies that enhance user experience by optimizing processes.",
    icon: consultancyIcon,
  },
];

function ServiceIcon({ src, alt }) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc =
    typeof src === "string" ? src : typeof src?.src === "string" ? src.src : "";

  if (failed || !resolvedSrc) {
    return <span className="tailored-service-icon-fallback" aria-hidden="true" />;
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className="tailored-service-icon"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function TailoredServicesSection() {
  return (
    <section className="tailored-services-section" aria-label="Tailored services">
      <div className="tailored-services-container">
        <p className="tailored-services-subtitle">Tailored Services</p>
        <h2 className="tailored-services-title">For Modern Business Needs</h2>

        <div className="tailored-services-grid">
          {services.map((service) => (
            <article key={service.title} className="tailored-service-card">
              <ServiceIcon src={service.icon} alt={service.title} />
              <h3 className="tailored-service-card-title">{service.title}</h3>
              <p className="tailored-service-card-description">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
