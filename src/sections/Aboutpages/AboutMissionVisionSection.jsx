import Image from "next/image";
import "./AboutMissionVisionSection.css";
import ourMissionIcon from "@/src/assets/homepage/our_mission.png";
import ourVisionIcon from "@/src/assets/homepage/our_vision.png";
import ourValuesIcon from "@/src/assets/homepage/our_values.png";

const CARDS = [
  {
    id: "mission",
    icon: ourMissionIcon,
    title: "OUR MISSION",
    body: "We are your technology partner for web, mobile, and software solutions. Our team handles challenges related to your online presence, regardless of your business size. With proven customer satisfaction, we deliver results.",
    wide: false,
  },
  {
    id: "vision",
    icon: ourVisionIcon,
    title: "OUR VISION",
    body: "We aim to create a future where all businesses can use technology to grow. Our goal is to be a leader in digital solutions, helping businesses connect with customers and improve processes.",
    wide: false,
  },
  {
    id: "values",
    icon: ourValuesIcon,
    title: "OUR VALUES",
    body: "We value collaboration and innovation, cultivating a supportive environment for ideas. Our commitment to work-life balance fosters personal and professional growth. We encourage team members to pursue passions and develop skills, ensuring everyone can thrive.",
    quote: "We commit to long-term partnerships based on trust.",
    wide: true,
  },
];

export default function AboutMissionVisionSection() {
  return (
    <section className="about-mvv-section" aria-label="Mission, vision, and values">
      <div className="about-mvv-container">
        <div className="about-mvv-grid">
          {CARDS.map((card) => (
            <article
              key={card.id}
              className={`about-mvv-card${card.wide ? " about-mvv-card--wide" : ""}`}
            >
              <header className="about-mvv-card-header">
                <Image
                  src={card.icon}
                  alt=""
                  className="about-mvv-card-icon"
                  width={32}
                  height={32}
                />
                <h2 className="about-mvv-card-title">{card.title}</h2>
              </header>

              <p className="about-mvv-card-body">{card.body}</p>

              {card.quote ? (
                <footer className="about-mvv-card-footer">
                  <hr className="about-mvv-card-divider" />
                  <p className="about-mvv-card-quote">&ldquo;{card.quote}&rdquo;</p>
                </footer>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
