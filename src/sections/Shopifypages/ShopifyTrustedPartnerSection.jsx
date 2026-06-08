import Image from "next/image";
import trustedBackground from "@/src/assets/homepage/trusted_background.png";
import "./ShopifyTrustedPartnerSection.css";

export default function ShopifyTrustedPartnerSection() {
  return (
    <section className="shopify-trusted-section" aria-labelledby="shopify-trusted-heading">
      <div className="shopify-trusted-bg-wrap" aria-hidden="true">
        <Image
          src={trustedBackground}
          alt=""
          fill
          priority={false}
          sizes="100vw"
          className="shopify-trusted-bg"
        />
        <div className="shopify-trusted-overlay" />
      </div>

      <div className="shopify-trusted-container">
        <h2 id="shopify-trusted-heading" className="shopify-trusted-title">
          We Are Your <span className="shopify-trusted-title-accent">Trusted</span> Partner
        </h2>
        <p className="shopify-trusted-desc">
          At XenelSoft, your success is our priority. We believe in collaboration, blending
          innovation, and transparency to deliver results that truly make a difference. Together, we
          turn possibilities into realities.
        </p>
      </div>
    </section>
  );
}
