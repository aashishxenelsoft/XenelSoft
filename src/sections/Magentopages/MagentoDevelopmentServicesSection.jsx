import Image from "next/image";
import Link from "next/link";
import checkedIcon from "@/src/assets/homepage/checked.png";
import "./MagentoDevelopmentServicesSection.css";

const SERVICE_ITEMS = [
  {
    id: "web-strategy",
    title: "Web Strategy And Planning",
    bullets: [
      "Understand your business goals, audience & competitive landscape",
      "Define store architecture, features & third-party integrations",
      "Create a clear roadmap with milestones, timelines & KPIs",
    ],
  },
  {
    id: "creative-design",
    title: "Creative Design",
    bullets: [
      "Design user-friendly Magento storefronts aligned with your brand",
      "Craft intuitive UX flows that drive engagement & conversions",
      "Deliver wireframes, mockups & design systems for approval",
    ],
  },
  {
    id: "responsive-development",
    title: "Responsive Development",
    bullets: [
      "Build custom Magento themes, extensions & backend modules",
      "Ensure mobile-first, cross-browser & performance-ready code",
      "Integrate payments, shipping, CRM & marketing tools seamlessly",
    ],
  },
  {
    id: "launch-optimization",
    title: "Launch & Optimization",
    bullets: [
      "Run thorough QA testing across devices, browsers & user flows",
      "Deploy to production with minimal downtime & data integrity",
      "Monitor analytics, speed & conversions post-launch for growth",
    ],
  },
];

export default function MagentoDevelopmentServicesSection() {
  return (
    <section
      className="magento-dev-services-section"
      aria-labelledby="magento-dev-services-heading"
    >
      <div className="magento-dev-services-container">
        <h2 id="magento-dev-services-heading" className="magento-dev-services-title">
          <span className="magento-dev-services-title-accent">XenelSoft&apos;s Magento Development</span>{" "}
          Services
        </h2>
        <p className="magento-dev-services-lead">
          We specialize in providing Magento web development, design, and marketing services
          designed to deliver a smooth experience. Our focus is on increasing high-end sales and
          improving other business functions.
        </p>

        <div className="magento-dev-services-panel">
          <div className="magento-dev-services-grid">
            {SERVICE_ITEMS.map((item) => (
              <article key={item.id} className="magento-dev-services-item">
                <div className="magento-dev-services-item-icon-wrap">
                  <Image
                    src={checkedIcon}
                    alt=""
                    width={22}
                    height={22}
                    className="magento-dev-services-item-icon"
                  />
                </div>
                <span className="magento-dev-services-item-divider" aria-hidden="true" />
                <div className="magento-dev-services-item-body">
                  <h3 className="magento-dev-services-item-title">{item.title}</h3>
                  <p className="magento-dev-services-item-label">In this process, we:</p>
                  <ul className="magento-dev-services-item-list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <Link href="/contact-us" className="magento-dev-services-cta">
            <span>Interested &amp; Have Questions? Give Us A Call!</span>
            <span className="magento-dev-services-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
