import Image from "next/image";
import Link from "next/link";
import bannerBg from "@/src/assets/homepage/banner.png";
import "./WebDevAgencySection.css";

export default function WebDevAgencySection() {
  return (
    <section className="webdev-agency-section" aria-labelledby="webdev-agency-heading">
      <div className="webdev-agency-bg-wrap" aria-hidden>
        <Image
          src={bannerBg}
          alt=""
          fill
          priority={false}
          sizes="100vw"
          className="webdev-agency-bg"
        />
      </div>

      <div className="webdev-agency-container">
        <div className="webdev-agency-card">
          <h2 id="webdev-agency-heading" className="webdev-agency-title">
            Sub Heading Required
          </h2>

          <p className="webdev-agency-lead">
            As A Top Website Development Agency, We Provide Website Design And Development Services
            That Give You An Edge Over Your Competitors &amp; Help You Stand Out In The Market. Hire
            Website Developers From The Best Website Development Company To Ensure Your Website Is
            Both Effective &amp; Competitive.
          </p>

          <p className="webdev-agency-body">
            We Are Proud To Be Recognized As A Top Website Development Agency Globally. We Have The
            Right Blend Of Creative Designers, Expert Web Developers, &amp; Google Certified Digital
            Marketers, Which Make Us A One-Stop Solution For Hundreds Of Our Clients, Spread Across
            The Globe. Our Mobile-Responsive Design Approach Guarantees That Your Website Looks
            &amp; Functions Well On Any Device. From Simple Website Design And Development,
            CMS-Based Solutions, &amp; Online Store Creation, To More Complex Business Applications
            &amp; Custom Design Solutions, We Customize Our Website Design And Development Services
            To Meet Your Unique Needs. Whatever Your Vision, We Are Committed To Delivering The
            Best Website Development Agency Services To Help Your Business Succeed.
          </p>

          <div className="webdev-agency-footer">
            <p className="webdev-agency-footer-text">
              Still Have Questions? No Worries! Share Your Requirements Here
            </p>
            <Link href="/contact-us" className="webdev-agency-footer-btn">
              <span>Reach Out To Us</span>
              <span className="webdev-agency-footer-btn-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
