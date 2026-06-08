import Image from "next/image";
import "./AboutInnovationSection.css";
import groupPhoto from "@/src/assets/homepage/group_photo.png";
import innovationStairs from "@/src/assets/homepage/innovation.png";

const MILESTONES = [
  {
    id: "beginning",
    title: "The Beginning",
    description:
      "Started with a vision to deliver innovative and reliable digital solutions. Built a strong foundation with a client-first approach.",
  },
  {
    id: "expertise",
    title: "Growing Expertise",
    description:
      "Expanded capabilities across mobile apps, web development, CRM systems, and digital services. Strengthened the team with skilled professionals.",
  },
  {
    id: "global",
    title: "Global Expansion",
    description:
      "Earned trust from clients worldwide through consistent delivery and quality. Established a strong and growing global presence.",
  },
  {
    id: "tech",
    title: "Tech Evolution",
    description:
      "Adopted modern technologies and agile methodologies to stay ahead. Focused on building scalable and future-ready solutions.",
  },
  {
    id: "excellence",
    title: "Delivering Excellence",
    description:
      "Continuously delivering secure, high-performance platforms across industries. Helping businesses grow and succeed in the digital era.",
  },
];

export default function AboutInnovationSection() {
  return (
    <section className="about-innovation-section" aria-labelledby="about-innovation-heading">
      <div className="about-innovation-container">
        <h2 id="about-innovation-heading" className="about-innovation-heading">
          <span className="about-innovation-heading-bold">12 Years</span>
          <span className="about-innovation-heading-light"> Of Digital Innovation</span>
        </h2>

        <div className="about-innovation-stage">
          <div className="about-innovation-photo-col">
            <Image
              src={groupPhoto}
              alt="XenelSoft team"
              className="about-innovation-photo-img"
              sizes="30vw"
              priority={false}
            />
          </div>

          <div className="about-innovation-timeline-col">
            <div className="about-innovation-milestones">
              {MILESTONES.map((item, index) => (
                <div
                  key={item.id}
                  className={`about-innovation-milestone about-innovation-milestone--${index + 1}`}
                >
                  <h3 className="about-innovation-milestone-title">{item.title}</h3>
                  <p className="about-innovation-milestone-text">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="about-innovation-stairs-wrap">
              <Image
                src={innovationStairs}
                alt="12 years innovation timeline"
                className="about-innovation-stairs-img"
                sizes="70vw"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
