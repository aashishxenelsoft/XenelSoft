"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import BlogRelatedSection from "@/src/sections/Blogpages/BlogRelatedSection";
import "./BlogDetailContentSection.css";

export default function BlogDetailContentSection({ post }) {
  const cardRef = useRef(null);
  const spacerRef = useRef(null);
  const { content } = post;

  useLayoutEffect(() => {
    const card = cardRef.current;
    const spacer = spacerRef.current;
    const section = card?.closest(".blog-detail-content-section");

    if (!card || !spacer || !section) return;

    const updateSpacer = () => {
      const sectionTop = section.getBoundingClientRect().top;
      const cardBottom = card.getBoundingClientRect().bottom;
      const gap = 56;
      const neededHeight = cardBottom - sectionTop + gap;

      spacer.style.minHeight = `${Math.max(neededHeight, 0)}px`;
    };

    updateSpacer();

    const observer = new ResizeObserver(updateSpacer);
    observer.observe(card);

    window.addEventListener("resize", updateSpacer);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSpacer);
    };
  }, [post]);

  return (
    <section className="blog-detail-content-section" aria-labelledby="blog-detail-title">
      <div className="blog-detail-content-section-inner">
        <article ref={cardRef} className="blog-detail-content-card">
          <h1 id="blog-detail-title" className="blog-detail-content-title">
            {post.title}
          </h1>

          <div className="blog-detail-content-body">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="blog-detail-content-paragraph">
                {paragraph}
              </p>
            ))}

            {content.link ? (
              <p className="blog-detail-content-paragraph">
                <a
                  href={content.link.href}
                  className="blog-detail-content-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.link.label}
                </a>
              </p>
            ) : null}

            {content.closingParagraph ? (
              <p className="blog-detail-content-paragraph">{content.closingParagraph}</p>
            ) : null}

            {content.featuredImage ? (
              <div className="blog-detail-content-featured-image">
                <Image
                  src={content.featuredImage}
                  alt={content.featuredImageAlt ?? post.title}
                  width={1200}
                  height={675}
                  className="blog-detail-content-featured-img"
                  sizes="(max-width: 767px) 100vw, 900px"
                  onLoad={() => {
                    const card = cardRef.current;
                    const spacer = spacerRef.current;
                    const section = card?.closest(".blog-detail-content-section");
                    if (!card || !spacer || !section) return;

                    const sectionTop = section.getBoundingClientRect().top;
                    const cardBottom = card.getBoundingClientRect().bottom;
                    spacer.style.minHeight = `${Math.max(cardBottom - sectionTop + 56, 0)}px`;
                  }}
                />
              </div>
            ) : null}
          </div>
        </article>
      </div>

      <div ref={spacerRef} className="blog-detail-content-spacer" aria-hidden="true" />
      <BlogRelatedSection />
    </section>
  );
}
