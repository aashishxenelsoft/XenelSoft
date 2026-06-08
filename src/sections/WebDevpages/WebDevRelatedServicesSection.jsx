import Image from "next/image";
import Link from "next/link";
import "./WebDevRelatedServicesSection.css";
import relatedServicesBg from "@/src/assets/homepage/related_services_background.png";
import productDevelopmentIcon from "@/src/assets/homepage/product_development2.png";
import itOutsourcingIcon from "@/src/assets/homepage/it_outsourcing.png";
import digitalMarketingIcon from "@/src/assets/homepage/digital_marketing2.png";

const RELATED_SERVICES = [
  {
    id: "product-development",
    icon: productDevelopmentIcon,
    title: "Product Development",
    description:
      "We design secure solutions for healthcare, social media, & auction platforms, guiding you from ideation to launch that grows your business.",
    href: "#",
  },
  {
    id: "it-outsourcing",
    icon: itOutsourcingIcon,
    title: "IT Outsourcing",
    description:
      "We offer secure it outsourcing services, including full stack, node.js, laravel, and shopify, to smooth operations and support your business growth.",
    href: "#",
  },
  {
    id: "digital-marketing",
    icon: digitalMarketingIcon,
    title: "Digital Marketing",
    description:
      "Digital marketing is cost-effective, increasing growth & visibility on search engines & social media, our services help increase sales, & grow profits.",
    href: "#",
  },
];

export default function WebDevRelatedServicesSection() {
  return (
    <section
      className="webdev-related-services-section"
      aria-labelledby="webdev-related-services-heading"
    >
      <div className="webdev-related-services-bg-wrap" aria-hidden="true">
        <Image
          src={relatedServicesBg}
          alt=""
          fill
          sizes="100vw"
          className="webdev-related-services-bg"
        />
        <div className="webdev-related-services-overlay" />
      </div>

      <div className="webdev-related-services-container">
        <header className="webdev-related-services-header">
          <h2 id="webdev-related-services-heading" className="webdev-related-services-title">
            Related Services
          </h2>
          <p className="webdev-related-services-subtitle">
            Let&apos;s take your business further—explore our services built for growth and
            innovation.
          </p>
        </header>

        <div className="webdev-related-services-grid">
          {RELATED_SERVICES.map((service) => (
            <article key={service.id} className="webdev-related-services-card">
              <div className="webdev-related-services-card-head">
                <div className="webdev-related-services-icon-wrap">
                  <Image
                    src={service.icon}
                    alt=""
                    width={32}
                    height={32}
                    className="webdev-related-services-icon"
                  />
                </div>
                <h3 className="webdev-related-services-card-title">{service.title}</h3>
              </div>

              <p className="webdev-related-services-card-desc">{service.description}</p>

              <Link href={service.href} className="webdev-related-services-card-link">
                Read More
                <span aria-hidden="true"> →</span>
              </Link>
            </article>
          ))}
        </div>

        <button type="button" className="webdev-related-services-load-more">
          Load More
        </button>
      </div>
    </section>
  );
}
