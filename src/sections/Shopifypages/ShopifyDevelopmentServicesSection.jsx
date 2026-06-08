import Image from "next/image";
import Link from "next/link";
import checkedIcon from "@/src/assets/homepage/checked.png";
import "./ShopifyDevelopmentServicesSection.css";

const SERVICE_ITEMS = [
  {
    id: "setup-development",
    title: "Setup & Development Services",
    description:
      "We help you get started on Shopify the right way — store setup, essential features, payments, shipping, and the integrations you need to start selling fast.",
  },
  {
    id: "design-theme",
    title: "Design & Theme Customization",
    description:
      "We refine your store layout, apply your brand across every page, incorporate your feedback, and polish design elements for a premium shopping experience.",
  },
  {
    id: "move-development",
    title: "Move To Development",
    description:
      "Our migration process and data transfer tools move products, customers, and orders into a more advanced Shopify store with minimal disruption.",
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    description:
      "We monitor performance, handle technical maintenance, apply security updates, and keep your store running smoothly after launch.",
  },
];

export default function ShopifyDevelopmentServicesSection() {
  return (
    <section
      className="shopify-dev-services-section"
      aria-labelledby="shopify-dev-services-heading"
    >
      <div className="shopify-dev-services-container">
        <h2 id="shopify-dev-services-heading" className="shopify-dev-services-title">
          XenelSoft&apos;s Shopify Development Services
        </h2>
        <p className="shopify-dev-services-lead">
          We specialize in providing Shopify web development, design, and marketing services
          designed to deliver a smooth experience. Our focus is on increasing high-end sales and
          improving other business functions.
        </p>

        <div className="shopify-dev-services-panel">
          <div className="shopify-dev-services-grid">
            {SERVICE_ITEMS.map((item) => (
              <article key={item.id} className="shopify-dev-services-item">
                <div className="shopify-dev-services-item-icon-wrap">
                  <Image
                    src={checkedIcon}
                    alt=""
                    width={22}
                    height={22}
                    className="shopify-dev-services-item-icon"
                  />
                </div>
                <span className="shopify-dev-services-item-divider" aria-hidden="true" />
                <div className="shopify-dev-services-item-body">
                  <h3 className="shopify-dev-services-item-title">{item.title}</h3>
                  <p className="shopify-dev-services-item-desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <Link href="/contact-us" className="shopify-dev-services-cta">
            <span>Interested &amp; Have Questions? Give Us A Call!</span>
            <span className="shopify-dev-services-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
