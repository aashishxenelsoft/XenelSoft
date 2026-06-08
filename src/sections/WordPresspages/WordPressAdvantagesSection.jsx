import Image from "next/image";
import Link from "next/link";
import wordpressIcon1 from "@/src/assets/homepage/wordpress_1.png";
import wordpressIcon2 from "@/src/assets/homepage/wordpress_2.png";
import wordpressIcon3 from "@/src/assets/homepage/wordpress_3.png";
import wordpressIcon4 from "@/src/assets/homepage/wordpress_4.png";
import wordpressIcon5 from "@/src/assets/homepage/wordpress_5.png";
import wordpressIcon6 from "@/src/assets/homepage/wordpress_6.png";
import "./WordPressAdvantagesSection.css";

const ADVANTAGE_CARDS = [
  {
    id: "simplicity",
    icon: wordpressIcon1,
    title: "Simplicity",
    description:
      "WordPress makes building & managing websites easy. With a quick setup, anyone can create a site & start adding content in just a few clicks.",
  },
  {
    id: "flexibility",
    icon: wordpressIcon2,
    title: "Flexibility",
    description:
      "WordPress works for all types of websites, like blogs, business sites, online stores, & portfolios. It offers many tools, along with themes & plugins.",
  },
  {
    id: "customization",
    icon: wordpressIcon3,
    title: "Customization",
    description:
      "WordPress is easy to customize. You can change the design, add features, and improve functionality with thousands of themes and plugins to match your needs.",
  },
  {
    id: "media-management",
    icon: wordpressIcon4,
    title: "Media Management",
    description:
      "WordPress makes it easy to add images, videos, and other media. Just drag and drop files to upload and organize them for a clean and professional look.",
  },
  {
    id: "seo-friendly",
    icon: wordpressIcon5,
    title: "SEO-Friendly",
    description:
      "WordPress is built for SEO, helping websites rank higher on Google. Additional SEO plugins improve visibility and make it easier for visitors to find the site.",
  },
  {
    id: "community-support",
    icon: wordpressIcon6,
    title: "Community Support",
    description:
      "WordPress has a big, helpful community. Users can find support through forums, blogs, tutorials, or WordCamps, making it easy to get help when needed.",
  },
];

export default function WordPressAdvantagesSection() {
  return (
    <section className="wordpress-advantages-section" aria-labelledby="wordpress-advantages-heading">
      <div className="wordpress-advantages-container">
        <h2 id="wordpress-advantages-heading" className="wordpress-advantages-title">
          Create. Manage. Grow – All With WordPress
        </h2>

        <p className="wordpress-advantages-intro">
          WordPress is a powerful, free, and open-source platform for building websites. Whether
          it&apos;s a blog, e-commerce store, portfolio, business site, or corporate page,
          WordPress makes it easy to create and manage your site without needing advanced coding
          skills.
        </p>

        <h3 className="wordpress-advantages-subtitle">Key Advantages Of WordPress</h3>

        <div className="wordpress-advantages-grid">
          {ADVANTAGE_CARDS.map((card) => (
            <article key={card.id} className="wordpress-advantages-card">
              <div className="wordpress-advantages-card-icon-wrap">
                <Image
                  src={card.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="wordpress-advantages-card-icon"
                />
              </div>
              <div className="wordpress-advantages-card-body">
                <h4 className="wordpress-advantages-card-title">{card.title}</h4>
                <p className="wordpress-advantages-card-desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="wordpress-advantages-footer">
          We provide exceptional service to our clients no matter what industry they belong to. Our
          team has experience and expertise in delivering exceptional outcomes that go beyond the
          expectations of our clients.
        </p>

        <div className="wordpress-advantages-cta-wrap">
          <Link href="#faq" className="wordpress-advantages-cta">
            Keep Exploring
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
