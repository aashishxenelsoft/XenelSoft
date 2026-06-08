import Image from "next/image";
import Link from "next/link";
import discoveryIcon from "@/src/assets/homepage/discovery.png";
import strategyIcon from "@/src/assets/homepage/strategy.png";
import developmentIcon from "@/src/assets/homepage/development.png";
import testingIcon from "@/src/assets/homepage/testingg.png";
import launchIcon from "@/src/assets/homepage/launch.png";
import maintenanceIcon from "@/src/assets/homepage/maintainance.png";
import "./WebDevHowWeWorkSection.css";

const processSteps = [
  {
    id: "discovery",
    title: "Discovery & Planning",
    description:
      "As the best website development company, we start with in-depth client discussions, explore competitors, and clearly outline the project's scope, deliverables, timeline, and budget to create a strong starting point.",
    icon: discoveryIcon,
  },
  {
    id: "strategy",
    title: "Strategy & Design",
    description:
      "Our top website development agency starts by sketching the basic layout, then moves on to designs that focus on user interface. Your feedback helps shape the final design. As a top website development agency, we ensure the design meets your goals.",
    icon: strategyIcon,
  },
  {
    id: "development",
    title: "Development",
    description:
      "Our website developers convert designs into a fully functional website using advanced front-end and back-end technologies. We add CMS, e-commerce, or third-party tools customized to suit your specific needs.",
    icon: developmentIcon,
  },
  {
    id: "testing",
    title: "Testing",
    description:
      "Before launch, our website developers thoroughly test functionality, performance, & security. Every element is checked to ensure a smooth user experience across all devices & browsers.",
    icon: testingIcon,
  },
  {
    id: "launch",
    title: "Launch",
    description:
      "After a final review, your website goes live smoothly. Our expert website developers keep an eye on its performance after launch to fix any immediate issues and make sure everything runs well.",
    icon: launchIcon,
  },
  {
    id: "maintenance",
    title: "Maintenance and Support",
    description:
      "Our support doesn't end at launch. We provide ongoing maintenance, updates, & performance improvements to keep your website running at its best. As a top website development agency, we ensure that your site continues to perform well.",
    icon: maintenanceIcon,
  },
];

export default function WebDevHowWeWorkSection() {
  return (
    <section className="webdev-how-we-work-section" aria-labelledby="webdev-how-we-work-heading">
      <div className="webdev-how-we-work-container">
        <div className="webdev-how-we-work-layout">
          <div className="webdev-how-we-work-intro">
            <h2 id="webdev-how-we-work-heading" className="webdev-how-we-work-title">
              How We Work
            </h2>
            <p className="webdev-how-we-work-subtitle">
              Simple, clear &amp; effective process that works for you.
            </p>
            <Link href="/contact-us" className="webdev-how-we-work-cta">
              Let&apos;s Connect <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="webdev-how-we-work-divider" aria-hidden="true" />

          <div className="webdev-how-we-work-cards-wrap">
            <div className="webdev-how-we-work-cards-track" role="list">
              {processSteps.map((step) => (
                <article key={step.id} className="webdev-how-we-work-card" role="listitem">
                  <div className="webdev-how-we-work-card-icon-wrap">
                    <Image
                      src={step.icon}
                      alt=""
                      width={22}
                      height={22}
                      className="webdev-how-we-work-card-icon"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3 className="webdev-how-we-work-card-title">{step.title}</h3>
                  <p className="webdev-how-we-work-card-description">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
