import Image from "next/image";
import Link from "next/link";
import magentoIcon1 from "@/src/assets/homepage/magento_1.png";
import magentoIcon2 from "@/src/assets/homepage/magento_2.png";
import magentoIcon3 from "@/src/assets/homepage/magento_3.png";
import magentoIcon4 from "@/src/assets/homepage/magento_4.png";
import magentoIcon5 from "@/src/assets/homepage/magento_5.png";
import magentoIcon6 from "@/src/assets/homepage/magento_6.png";
import "./MagentoBenefitsSection.css";

const BENEFIT_CARDS = [
  {
    id: "flexibility",
    icon: magentoIcon1,
    title: "Flexibility",
    description:
      "It provides excellent flexibility, allowing smooth connection with third-party tools, improving your store's features, and offering various management options and supports deep customization",
  },
  {
    id: "mobile-friendly",
    icon: magentoIcon2,
    title: "Mobile-Friendly Design",
    description:
      "It is designed to work smoothly on mobile devices, providing a fast and easy shopping experience for customers on the go. This helps reduce cart losses, improve response times, and manage sales.",
  },
  {
    id: "open-source",
    icon: magentoIcon3,
    title: "Open Source",
    description:
      "It's free to use and has a large community of developers always working to improve it. This gives you access to expert help and solutions, making sure your website stays secure and runs smoothly.",
  },
  {
    id: "security",
    icon: magentoIcon4,
    title: "Increased Security",
    description:
      "It provides strong security features to keep your data safe and allows you to monitor your store's status in real-time and helps detect any issues early, so you can take action and protect your business.",
  },
  {
    id: "multi-store",
    icon: magentoIcon5,
    title: "Multi-Store Management",
    description:
      "Users can manage multiple online stores from a single Magento installation, streamlining operations and reducing administrative overhead. Each store can have its unique design, catalog, pricing, and promotions.",
  },
  {
    id: "customize-store",
    icon: magentoIcon6,
    title: "Customize Your Store",
    description:
      "Users can manage customer accounts, profiles, and interactions. That includes customer segmentation, personalized shopping experiences, customer groups, and targeted marketing campaigns based on customer behavior.",
  },
];

export default function MagentoBenefitsSection() {
  return (
    <section className="magento-benefits-section" aria-labelledby="magento-benefits-heading">
      <div className="magento-benefits-container">
        <h2 id="magento-benefits-heading" className="magento-benefits-title">
          Build, Grow, and Manage Your eCommerce Store with Magento
        </h2>

        <p className="magento-benefits-intro">
          As we all know, everything is digital in today&apos;s world, &amp; in eCommerce, Magento
          is considered one of the top web development services. It is a powerful &amp; adaptable
          platform that helps businesses create feature-rich online stores. With its comprehensive
          tools, it allows merchants to provide personalized, user-friendly shopping experiences
          while effectively managing their products &amp; services.
        </p>

        <h3 className="magento-benefits-subtitle">
          Why <span className="magento-benefits-subtitle-accent">Magento</span> Stands Out
        </h3>

        <div className="magento-benefits-grid">
          {BENEFIT_CARDS.map((card) => (
            <article key={card.id} className="magento-benefits-card">
              <div className="magento-benefits-card-icon-wrap">
                <Image
                  src={card.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="magento-benefits-card-icon"
                />
              </div>
              <div className="magento-benefits-card-body">
                <h4 className="magento-benefits-card-title">{card.title}</h4>
                <p className="magento-benefits-card-desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="magento-benefits-footer">
          Simplify your journey with our expert development, design, and strategic marketing
          services. We focus on increasing your sales and optimizing business processes to help you
          succeed in the digital space.
        </p>

        <div className="magento-benefits-cta-wrap">
          <Link href="#faq" className="magento-benefits-cta">
            Think Digital
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
