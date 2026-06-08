import Image from "next/image";
import Link from "next/link";
import "./Footer.css";
import footerBackground from "@/src/assets/homepage/footer_background.png";
import logo from "@/src/assets/homepage/logo.png";
import instagramIcon from "@/src/assets/homepage/instagram.png";
import facebookIcon from "@/src/assets/homepage/facebook.png";
import linkedinIcon from "@/src/assets/homepage/linkedin.png";

const footerColumns = [
  {
    title: "Links",
    showTitleUnderline: false,
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Media", href: "#" },
      { label: "Blog", href: "/blog" },
      { label: "Career", href: "/career" },
      { label: "Company Profile", href: "#" },
      { label: "Business Consultancy", href: "#", active: true },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Design",
    showTitleUnderline: true,
    links: [
      { label: "Custom Website Design Service", href: "#" },
      { label: "Logo Designing Service", href: "#" },
      { label: "UI Design", href: "#" },
    ],
  },
  {
    title: "Development",
    showTitleUnderline: true,
    links: [
      { label: "E-Commerce", href: "/solutions/shopify" },
      { label: "Shopify", href: "/solutions/shopify" },
      { label: "CMS", href: "#" },
      { label: "WordPress", href: "/solutions/wordpress" },
      { label: "Laravel", href: "/solutions/laravel" },
      { label: "Mobile Application Development", href: "#" },
      { label: "Maintenance", href: "#" },
    ],
  },
  {
    title: "Digital Marketing",
    showTitleUnderline: true,
    links: [
      { label: "SEO", href: "#" },
      { label: "SMM", href: "#" },
      { label: "PPC", href: "#" },
      { label: "ORM", href: "#" },
      { label: "Healthcare", href: "#" },
    ],
  },
  {
    title: "Other Links",
    showTitleUnderline: true,
    links: [
      { label: "Refund & Cancellation", href: "#" },
      { label: "Testimonial", href: "#" },
      { label: "FAQ", href: "/career#faq" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

const socialLinks = [
  { label: "Instagram", href: "#", icon: instagramIcon },
  { label: "Facebook", href: "#", icon: facebookIcon },
  { label: "LinkedIn", href: "#", icon: linkedinIcon },
];

export default function Footer() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div
        className="site-footer-background"
        style={{ backgroundImage: `url(${footerBackground.src})` }}
        aria-hidden="true"
      />

      <div className="site-footer-inner">
        <div className="site-footer-grid">
          {footerColumns.map((column, index) => (
            <nav
              key={column.title}
              className={`site-footer-column${index === 0 ? " site-footer-column--links" : ""}`}
              aria-label={column.title}
            >
              {index === 0 ? (
                <div className="site-footer-brand">
                  <Link href="/" className="site-footer-logo-link">
                    <Image
                      src={logo}
                      alt="XenelSoft Technologies"
                      className="site-footer-logo"
                      priority={false}
                    />
                  </Link>
                  <p className="site-footer-tagline">Building Business Online</p>
                </div>
              ) : null}

              <h3
                className={`site-footer-column-title${column.showTitleUnderline ? " site-footer-column-title--lined" : ""
                  }`}
              >
                {column.title}
              </h3>
              <ul className="site-footer-links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`site-footer-link${link.active ? " site-footer-link--active" : ""}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {index === 0 ? (
                <div className="site-footer-social">
                  {socialLinks.map((social) => (
                    <Link
                      key={social.label}
                      href={social.href}
                      className="site-footer-social-link"
                      aria-label={social.label}
                    >
                      <Image
                        src={social.icon}
                        alt=""
                        width={24}
                        height={24}
                        className="site-footer-social-icon"
                        aria-hidden
                      />
                    </Link>
                  ))}
                </div>
              ) : null}
            </nav>
          ))}
        </div>
      </div>

      <div className="site-footer-bar">
        <p className="site-footer-copyright">
          Copyright © {new Date().getFullYear()} XenelSoft Technologies Pvt. Ltd | Designed with passion at{" "}
          <strong>XenelSoft</strong>
        </p>
      </div>
    </footer>
  );
}
