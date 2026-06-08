import Image from "next/image";
import Link from "next/link";
import checkedIcon from "@/src/assets/homepage/checked.png";
import "./LaravelStepsSection.css";

const STEP_ITEMS = [
  {
    id: "project-setup",
    title: "Project Setup",
    description:
      "We begin by getting to know your business goals. Then, we create a plan for the website, focusing on the best design and features. This step ensures your website will meet your needs.",
  },
  {
    id: "controller-creation",
    title: "Controller Creation",
    description:
      "It acts like a helper for your website. They manage what happens when a user interacts with your site. We create these helpers to make sure your website works smoothly and shows the right information.",
  },
  {
    id: "frontend-testing",
    title: "Frontend Development & Testing",
    description:
      "It is all about designing how your website looks. We focus on making the website easy to use. Afterward, we perform detailed testing and check for bugs or errors to make sure your website works perfectly.",
  },
  {
    id: "routing",
    title: "Routing",
    description:
      "It is like a map for a website. It helps direct users to the right pages when they click on links. We set up this system to make sure visitors can easily find what they're looking for on your site.",
  },
  {
    id: "validation",
    title: "Validation",
    description:
      "It is like a double-checking process for the information users enter. For example, if someone fills out a form with an email address, we ensure it's entered correctly. This helps prevent mistakes.",
  },
  {
    id: "deployment",
    title: "Deployment",
    description:
      "Once everything is ready and tested, we launch your website. This means moving it from our development environment to the live web, where your customers can access it.",
  },
];

export default function LaravelStepsSection() {
  return (
    <section className="laravel-steps-section" aria-labelledby="laravel-steps-heading">
      <div className="laravel-steps-container">
        <h2 id="laravel-steps-heading" className="laravel-steps-title">
          Key Steps In Laravel Development
        </h2>
        <p className="laravel-steps-lead">
          Our approach ensures every project is completed efficiently while maintaining a
          user-friendly experience.
        </p>

        <div className="laravel-steps-panel">
          <div className="laravel-steps-grid">
            {STEP_ITEMS.map((item) => (
              <article key={item.id} className="laravel-steps-item">
                <div className="laravel-steps-item-icon-wrap">
                  <Image
                    src={checkedIcon}
                    alt=""
                    width={22}
                    height={22}
                    className="laravel-steps-item-icon"
                  />
                </div>
                <span className="laravel-steps-item-divider" aria-hidden="true" />
                <div className="laravel-steps-item-body">
                  <h3 className="laravel-steps-item-title">{item.title}</h3>
                  <p className="laravel-steps-item-desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <Link href="/contact-us" className="laravel-steps-cta">
            <span>Interested &amp; Have Questions? Give Us A Call!</span>
            <span className="laravel-steps-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
