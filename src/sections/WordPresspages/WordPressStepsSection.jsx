import Image from "next/image";
import Link from "next/link";
import checkedIcon from "@/src/assets/homepage/checked.png";
import "./WordPressStepsSection.css";

const STEP_ITEMS = [
  {
    id: "planning-strategy",
    title: "Planning And Strategy",
    description:
      "We begin by setting clear goals and understanding the target audience. This helps us structure the website and create relevant content that attracts the right visitors. Choosing a niche keeps the site focused and valuable.",
  },
  {
    id: "technical-setup",
    title: "Technical Setup",
    description:
      "Next, we help you choose and register a domain name that fits your brand. This is the address people will use to visit your website. Then, we pick a reliable web hosting provider to make sure your website is always online.",
  },
  {
    id: "design-customization",
    title: "Design And Customization",
    description:
      "We focus on making your website look great and match your brand. Whether using a theme or creating a unique one, we make sure it reflects your style with the right colors, fonts, and layout.",
  },
  {
    id: "adding-functionality",
    title: "Adding Functionality",
    description:
      "After the design, we improve your website's features using plugins. These can add contact forms, social media links, SEO tools, and security features, making your site more interactive and user-friendly.",
  },
  {
    id: "content-creation",
    title: "Content Creation",
    description:
      "We begin developing and adding the content by filling in the pages: the homepage, about page, and contact page. This includes relevant text, images, and videos to engage and inform visitors.",
  },
  {
    id: "optimization-maintenance",
    title: "Optimization And Maintenance",
    description:
      "We keep the site running smoothly by improving speed and keeping it secure. We regularly update WordPress, themes, and plugins, and use practices that help increase search engine rankings.",
  },
];

export default function WordPressStepsSection() {
  return (
    <section className="wordpress-steps-section" aria-labelledby="wordpress-steps-heading">
      <div className="wordpress-steps-container">
        <h2 id="wordpress-steps-heading" className="wordpress-steps-title">
          Steps We Follow For WordPress Development
        </h2>
        <p className="wordpress-steps-lead">
          An organized and efficient process to build your ideal WordPress site.
        </p>

        <div className="wordpress-steps-panel">
          <div className="wordpress-steps-grid">
            {STEP_ITEMS.map((item) => (
              <article key={item.id} className="wordpress-steps-item">
                <div className="wordpress-steps-item-icon-wrap">
                  <Image
                    src={checkedIcon}
                    alt=""
                    width={22}
                    height={22}
                    className="wordpress-steps-item-icon"
                  />
                </div>
                <span className="wordpress-steps-item-divider" aria-hidden="true" />
                <div className="wordpress-steps-item-body">
                  <h3 className="wordpress-steps-item-title">{item.title}</h3>
                  <p className="wordpress-steps-item-desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <Link href="/contact-us" className="wordpress-steps-cta">
            <span>Interested &amp; Have Questions? Give Us A Call!</span>
            <span className="wordpress-steps-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
