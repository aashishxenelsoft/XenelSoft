import Image from "next/image";
import shopifyIcon1 from "@/src/assets/homepage/shopify_1.png";
import shopifyIcon2 from "@/src/assets/homepage/shopify_2.png";
import shopifyIcon3 from "@/src/assets/homepage/shopify_3.png";
import shopifyIcon4 from "@/src/assets/homepage/shopify_4.png";
import shopifyIcon5 from "@/src/assets/homepage/shopify_5.png";
import shopifyIcon6 from "@/src/assets/homepage/shopify_6.png";
import "./ShopifyFeaturesSection.css";

const FEATURE_CARDS = [
  {
    id: "browsers-to-buyers",
    icon: shopifyIcon1,
    title: "Turn Browsers Into Buyers",
    description:
      "Increase conversions with the world's highest-converting secure checkout.",
  },
  {
    id: "automate-shipping",
    icon: shopifyIcon2,
    title: "Automate Shipping",
    description:
      "Quickly ship products with simple label generation and real-time tracking.",
  },
  {
    id: "sell-everywhere",
    icon: shopifyIcon3,
    title: "Sell Everywhere",
    description: "Expand your reach by marketing and selling across multiple channels.",
  },
  {
    id: "manage-finances",
    icon: shopifyIcon4,
    title: "Manage Finances",
    description: "Easily track sales, taxes, and expenses with Shopify's built-in tools.",
  },
  {
    id: "keep-growing",
    icon: shopifyIcon5,
    title: "Keep Growing",
    description:
      "Shopify provides everything you need to develop your business, from AI-powered insights to deep shipping discounts.",
  },
  {
    id: "customize-store",
    icon: shopifyIcon6,
    title: "Customize Your Store",
    description:
      "Create a unique online shopping experience with thousands of apps and themes designed to your brand.",
  },
];

export default function ShopifyFeaturesSection() {
  return (
    <section className="shopify-features-section" aria-labelledby="shopify-features-heading">
      <div className="shopify-features-container">
        <h2 id="shopify-features-heading" className="shopify-features-title">
          Shopify
        </h2>

        <div className="shopify-features-grid">
          {FEATURE_CARDS.map((card) => (
            <article key={card.id} className="shopify-features-card">
              <div className="shopify-features-card-icon-wrap">
                <Image
                  src={card.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="shopify-features-card-icon"
                />
              </div>
              <div className="shopify-features-card-body">
                <h3 className="shopify-features-card-title">{card.title}</h3>
                <p className="shopify-features-card-desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="shopify-features-footer">
          Whether you&apos;re launching your first E - Commerce website or managing a global retail business, Shopify provides the tools to help your business succeed.
        </p>
      </div>
    </section>
  );
}
