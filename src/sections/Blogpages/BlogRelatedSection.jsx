import Image from "next/image";
import Link from "next/link";
import { getRelatedBlogPosts } from "@/src/data/blogPosts";
import "./BlogRelatedSection.css";

export default function BlogRelatedSection() {
  const relatedPosts = getRelatedBlogPosts();

  return (
    <section className="blog-detail-related-section" aria-labelledby="blog-related-heading">
      <h2 id="blog-related-heading" className="blog-detail-related-title">
        Related Blogs
      </h2>

      <div className="blog-detail-related-grid">
        {relatedPosts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="blog-detail-related-card"
            aria-label={`Read: ${post.title}`}
          >
            <div className="blog-detail-related-card-background">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="blog-detail-related-card-bg-img"
                sizes="(max-width: 767px) 100vw, 33vw"
              />
              <div className="blog-detail-related-card-overlay" />
            </div>

            <div className="blog-detail-related-card-header">
              <h3 className="blog-detail-related-card-title">{post.title}</h3>
              <span className="blog-detail-related-card-category">{post.category}</span>
            </div>

            <div className="blog-detail-related-card-footer">
              <span className="blog-detail-related-card-read-btn">Read</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
