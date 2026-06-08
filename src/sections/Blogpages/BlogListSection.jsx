"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/src/data/blogPosts";
import "./BlogListSection.css";

const CATEGORIES = [
  "All",
  "App Development",
  "Artificial Intelligence",
  "Custom Web Design",
  "Search Engine Optimization",
  "Internet Marketing",
  "Digital Marketing Agency",
  "CMS Website Designing",
  "E-Commerce Website Development",
  "Graphic Design",
  "Magento Web Development",
  "ORM",
  "SEO",
  "Web Designing"
];

export default function BlogListSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section className="blog-list-section" aria-label="Blog Listings">
      <div className="blog-list-container">

        {/* Left Sidebar */}
        <aside className="blog-sidebar">
          {/* Search Box with icon on the right */}
          <div className="blog-sidebar-search">
            <input
              type="text"
              className="blog-sidebar-search-input"
              placeholder="Search our blogs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <svg className="blog-sidebar-search-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Categories Title and List */}
          <div className="blog-sidebar-categories">
            <h2 className="blog-sidebar-categories-title">Categories</h2>
            <div className="blog-sidebar-category-list">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  className={`blog-sidebar-category-item ${activeCategory === category ? "active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Content Area: Blog Grid */}
        <main className="blog-content-area">
          {filteredPosts.length > 0 ? (
            <div className="blog-grid">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="blog-card"
                  aria-label={`Read: ${post.title}`}
                >
                  {/* Full Cover Background Image */}
                  <div className="blog-card-background">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="blog-card-bg-img"
                      sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 38vw"
                      priority
                    />
                    <div className="blog-card-overlay" />
                  </div>

                  {/* Header content at the top */}
                  <div className="blog-card-header">
                    <h3 className="blog-card-title">{post.title}</h3>
                    <span className="blog-card-category">{post.category}</span>
                  </div>

                  {/* Read button at the bottom-left */}
                  <div className="blog-card-footer">
                    <span className="blog-card-read-btn">Read</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="blog-no-results">
              <svg className="blog-no-results-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="blog-no-results-title">No articles found</p>
              <p className="blog-no-results-desc">We couldn't find any articles matching your search or filters. Try adjusting your query.</p>
              <button
                className="blog-clear-btn"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </main>

      </div>
    </section>
  );
}
