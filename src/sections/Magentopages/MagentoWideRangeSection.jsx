import Image from "next/image";
import magentoIcon7 from "@/src/assets/homepage/magento_7.png";
import magentoIcon8 from "@/src/assets/homepage/magento_8.png";
import magentoIcon9 from "@/src/assets/homepage/magento_9.png";
import magentoIcon10 from "@/src/assets/homepage/magento_10.png";
import magentoIcon11 from "@/src/assets/homepage/magento_11.png";
import magentoIcon12 from "@/src/assets/homepage/magento_12.png";
import "./MagentoWideRangeSection.css";

const SERVICE_CARDS = [
  {
    id: "magento-2",
    icon: magentoIcon7,
    title: "Magento 2 Development",
    description:
      "Whether you're building a B2C, B2B, or B2B2C platform, our expert Magento developers can help you create a powerful eCommerce site from scratch or upgrade your existing one.",
  },
  {
    id: "frontend",
    icon: magentoIcon8,
    title: "Front-End Development",
    description:
      "Our developers specialize in creating user-friendly and visually appealing websites, ensuring a seamless shopping experience for your customers.",
  },
  {
    id: "ecommerce-design",
    icon: magentoIcon9,
    title: "Magento eCommerce Design",
    description:
      "Create an engaging shopping experience with custom Magento eCommerce layouts crafted for your business. We include the latest trends to make your e-store stand out.",
  },
  {
    id: "api-integration",
    icon: magentoIcon10,
    title: "API Module Integration",
    description:
      "We specialize in third-party API integrations, such as FedEx and UPS, to improve your website's performance and simplify operations.",
  },
  {
    id: "marketplace",
    icon: magentoIcon11,
    title: "Magento Marketplace",
    description:
      "Our team helps turn your e-store into a marketplace by adding extensions and plugins to improve the user experience.",
  },
  {
    id: "payment",
    icon: magentoIcon12,
    title: "Payment Module Services",
    description:
      "We develop various payment modules to support multiple gateways, ensuring secure and convenient transactions for your customers.",
  },
];

export default function MagentoWideRangeSection() {
  return (
    <section className="magento-wide-range-section" aria-labelledby="magento-wide-range-heading">
      <div className="magento-wide-range-container">
        <h2 id="magento-wide-range-heading" className="magento-wide-range-title">
          A Wide Range Of Services
        </h2>
        <p className="magento-wide-range-lead">
          To stay among the leading Magento development company, we use agile and DevOps practices
          throughout the entire product development lifecycle. Explore some of our services.
        </p>

        <div className="magento-wide-range-grid">
          {SERVICE_CARDS.map((card) => (
            <article key={card.id} className="magento-wide-range-card">
              <div className="magento-wide-range-card-head">
                <Image
                  src={card.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="magento-wide-range-card-icon"
                />
                <h3 className="magento-wide-range-card-title">{card.title}</h3>
              </div>
              <p className="magento-wide-range-card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
