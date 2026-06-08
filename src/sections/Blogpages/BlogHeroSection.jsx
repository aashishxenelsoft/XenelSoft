import Image from "next/image";
import Link from "next/link";
import "./BlogHeroSection.css";
import blogHeaderImg from "@/src/assets/homepage/blog_header.png";
import blogArrowImg from "@/src/assets/homepage/blog_arrow.png";

export default function BlogHeroSection() {
  return (
    <section className="blog-hero-section" aria-labelledby="blog-hero-heading">
      <div className="blog-hero-container">

        {/* Widescreen Hero Card */}
        <article className="blog-hero-card">
          <div className="blog-hero-card-media">
            <Image
              src={blogHeaderImg}
              alt="Is GEO the New SEO?"
              fill
              priority
              className="blog-hero-card-img"
              sizes="100vw"
            />
            {/* Subtle premium dark gradient overlay for text legibility */}
            <div className="blog-hero-card-overlay" />
          </div>

          {/* Centering Aligner that aligns content perfectly with the navbar */}
          <div className="blog-hero-card-content-aligner">
            <div className="blog-hero-card-content">
              {/* Breadcrumb Navigation */}
              <nav className="blog-hero-breadcrumb" aria-label="Breadcrumb">
                <Link href="/" className="blog-hero-breadcrumb-link">
                  Home
                </Link>
                <span className="blog-hero-breadcrumb-separator" aria-hidden="true">
                  &gt;
                </span>
                <span className="blog-hero-breadcrumb-current">Blogs</span>
              </nav>

              {/* Banner Text Details */}
              <div className="blog-hero-card-body">
                <span className="blog-hero-card-tag">SEO</span>
                <h1 id="blog-hero-heading" className="blog-hero-title">
                  Is GEO the New SEO? Why Your Local Business Needs to Know
                </h1>
                <p className="blog-hero-description">
                  In the age of artificial intelligence, everything is changing, and on the internet, SEO and GEO are playing significant roles. SEO, which refers to Search Engine Optimisation, has been the backbone of digital visibility. It is a significant tool for...
                </p>
              </div>
            </div>

            {/* Right Arrow Action */}
            <div className="blog-hero-arrow-wrapper">
              <Image
                src={blogArrowImg}
                alt="Arrow"
                className="blog-hero-arrow-icon"
                width={150}
                height={60}
              />
            </div>
          </div>
        </article>

      </div>
    </section>
  );
}
