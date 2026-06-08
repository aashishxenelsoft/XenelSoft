import Image from "next/image";
import Link from "next/link";
import "./AboutHeroSection.css";
import aboutHeroImage from "@/src/assets/homepage/about_hero.png";

export default function AboutHeroSection() {
  return (
    <section className="about-hero-section" aria-labelledby="about-hero-heading">
      <div className="about-hero-container">
        <nav className="about-hero-breadcrumb" aria-label="Breadcrumb">
          <Link href="/" className="about-hero-breadcrumb-link">
            Home
          </Link>
          <span className="about-hero-breadcrumb-separator" aria-hidden="true">
            &gt;
          </span>
          <span className="about-hero-breadcrumb-current">About Us</span>
        </nav>

        <div className="about-hero-visual">
          <Image
            src={aboutHeroImage}
            alt=""
            className="about-hero-collage"
            priority
            sizes="(max-width: 1340px) 100vw, 1340px"
          />

          <div className="about-hero-copy">
            <h1 id="about-hero-heading" className="about-hero-title">
              <span className="about-hero-title-bold">Innovation That Moves</span>
              <br />
              <span className="about-hero-title-light">Businesses Forward</span>
            </h1>
            <p className="about-hero-description">
              Helping Brands Evolve Through Smart, Reliable, And Modern Digital Solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
