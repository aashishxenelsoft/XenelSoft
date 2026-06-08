import Image from "next/image";
import differenceIcon1 from "@/src/assets/homepage/difference_1.png";
import differenceIcon2 from "@/src/assets/homepage/difference_2.png";
import differenceIcon3 from "@/src/assets/homepage/difference_3.png";
import differenceIcon4 from "@/src/assets/homepage/difference_4.png";
import differenceIcon5 from "@/src/assets/homepage/difference_5.png";
import differenceIcon6 from "@/src/assets/homepage/difference_6.png";
import "./ShopifyDifferenceSection.css";

const DIFFERENCE_CARDS = [
  {
    id: "on-time",
    icon: differenceIcon1,
    title: "Delivering Projects On Time",
    description:
      "We understand your business needs, create a clear timeline, and make sure everything is delivered on time as per your specifications.",
  },
  {
    id: "business-focused",
    icon: differenceIcon2,
    title: "Business-Focused Service Models",
    description:
      "Our services are carefully designed to align with your business's unique needs, providing flexible, innovative, and highly effective solutions.",
  },
  {
    id: "project-updates",
    icon: differenceIcon3,
    title: "Regular Project Updates",
    description:
      "Our dedicated team of expert shopify developers keeps you informed on the progress of your project & welcomes your feedback at every stage.",
  },
  {
    id: "ongoing-assistance",
    icon: differenceIcon4,
    title: "Ongoing Assistance",
    description:
      "We are committed to serving our clients even after project completion. Whether it's a bug or technical issue, our assistance is always just a call away.",
  },
  {
    id: "trusted-team",
    icon: differenceIcon5,
    title: "Trusted & Professional Team",
    description:
      "Our team is the backbone of our success, committed to delivering exceptional client satisfaction, unparalleled expertise, and top-quality services.",
  },
  {
    id: "smart-tech",
    icon: differenceIcon6,
    title: "Smart Technology For Better Results",
    description:
      "With the power of smart technology, we simplify workflows, providing efficient, fast, and error-free eCommerce solutions that lead to impressive results.",
  },
];

export default function ShopifyDifferenceSection() {
  return (
    <section className="shopify-difference-section" aria-labelledby="shopify-difference-heading">
      <div className="shopify-difference-container">
        <h2 id="shopify-difference-heading" className="shopify-difference-title">
          The Difference We Bring To The Industry
        </h2>
        <p className="shopify-difference-lead">
          Partner with the best Shopify development company that makes a real difference with smart
          solutions &amp; delivers high-quality results.
        </p>

        <div className="shopify-difference-grid">
          {DIFFERENCE_CARDS.map((card) => (
            <article key={card.id} className="shopify-difference-card">
              <div className="shopify-difference-card-head">
                <Image
                  src={card.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="shopify-difference-card-icon"
                />
                <h3 className="shopify-difference-card-title">{card.title}</h3>
              </div>
              <p className="shopify-difference-card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
