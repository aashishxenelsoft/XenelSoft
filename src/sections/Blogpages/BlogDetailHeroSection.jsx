import Image from "next/image";
import Link from "next/link";
import "./BlogDetailHeroSection.css";
import blogDetailHeaderBg from "@/src/assets/homepage/blog_detail_header.png";

export default function BlogDetailHeroSection({ post }) {
  return (
    <section className="blog-detail-hero" aria-label="Blog article header">
      <div className="blog-detail-hero-media">
        <Image
          src={blogDetailHeaderBg}
          alt=""
          fill
          priority
          className="blog-detail-hero-img"
          sizes="100vw"
        />
        <div className="blog-detail-hero-overlay" aria-hidden="true" />
      </div>

      <div className="blog-detail-hero-inner">
        <nav className="blog-detail-hero-breadcrumb" aria-label="Breadcrumb">
          <Link href="/" className="blog-detail-hero-breadcrumb-link">
            Home
          </Link>
          <span className="blog-detail-hero-breadcrumb-separator" aria-hidden="true">
            &gt;
          </span>
          <Link href="/blog" className="blog-detail-hero-breadcrumb-link">
            Blogs
          </Link>
          <span className="blog-detail-hero-breadcrumb-separator" aria-hidden="true">
            &gt;
          </span>
          <span className="blog-detail-hero-breadcrumb-current">{post.title}</span>
        </nav>
      </div>
    </section>
  );
}
