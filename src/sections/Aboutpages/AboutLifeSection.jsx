import Image from "next/image";
import Button from "@/src/components/button";
import "./AboutLifeSection.css";
import groupPhoto2 from "@/src/assets/homepage/group_photo2.png";
import heartIcon from "@/src/assets/homepage/heart.png";
import collaborativeIcon from "@/src/assets/homepage/collaborative.png";
import innovation2Icon from "@/src/assets/homepage/innovation2.png";
import continuesIcon from "@/src/assets/homepage/continuos.png";

const FEATURES = [
  {
    id: "balance",
    icon: heartIcon,
    title: "Work-Life Balance",
    description:
      "We believe in working hard and playing harder. Enjoy a healthy balance between professional growth and personal wellbeing.",
  },
  {
    id: "culture",
    icon: collaborativeIcon,
    title: "Collaborative Culture",
    description:
      "Work alongside talented individuals who value teamwork, respect, and open communication.",
  },
  {
    id: "innovation",
    icon: innovation2Icon,
    title: "Innovation Driven",
    description:
      "Your ideas matter. We encourage creative thinking and provide platforms to bring your innovations to life.",
  },
  {
    id: "learning",
    icon: continuesIcon,
    title: "Continuous Learning",
    description:
      "Access workshops, seminars, masterclasses, and training programs to keep your skills sharp and relevant.",
  },
];

export default function AboutLifeSection() {
  return (
    <section className="about-life-section" aria-labelledby="about-life-heading">
      <div className="about-life-container">
        <header className="about-life-header">
          <h2 id="about-life-heading" className="about-life-title">
            Life @ XenelSoft
          </h2>
          <p className="about-life-subtitle">
            We don&apos;t just work. We live, we love, and we laugh.
          </p>
        </header>

        <div className="about-life-layout">
          <div className="about-life-photo-wrap">
            <Image
              src={groupPhoto2}
              alt="Life at XenelSoft — team moments in the office"
              className="about-life-photo-img"
              sizes="(max-width: 900px) 100vw, 48vw"
              priority={false}
            />
          </div>
          <div className="about-life-content">
            <div className="about-life-grid">
              {FEATURES.map((feature) => (
                <article key={feature.id} className="about-life-feature">
                  <div className="about-life-feature-icon-wrap">
                    <Image
                      src={feature.icon}
                      alt=""
                      className="about-life-feature-icon"
                      width={22}
                      height={22}
                    />
                  </div>
                  <h3 className="about-life-feature-title">{feature.title}</h3>
                  <p className="about-life-feature-text">{feature.description}</p>
                </article>
              ))}

              <Button text="See Careers" href="/career" className="about-life-cta" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
