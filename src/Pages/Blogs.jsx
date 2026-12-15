import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaNewspaper,
  FaRedo,
  FaSearch,
} from "react-icons/fa";
import "../Css/Blogs.css";
import {
  API_BASE_URL,
  estimateReadTime,
  extractPostsList,
  formatBlogDate,
  getCategoryLabel,
  getThumbnailUrl,
  stripHtml,
} from "../utils/blogHelpers";

function Blogs() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [failedImages, setFailedImages] = useState({});

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${API_BASE_URL}/api/blog-posts`);
      setPosts(extractPostsList(res.data));
    } catch (err) {
      console.error("Failed to fetch blog posts:", err);
      setError(
        "Unable to load blog articles right now. Please make sure the server is running and try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const categories = useMemo(() => {
    const unique = new Set();
    posts.forEach((post) => {
      const label = getCategoryLabel(post.category);
      if (label) unique.add(label);
    });
    return ["All", ...Array.from(unique)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return posts.filter((post) => {
      const categoryLabel = getCategoryLabel(post.category);
      const matchesCategory =
        selectedCategory === "All" || categoryLabel === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const title = (post.title || "").toLowerCase();
      const excerpt = stripHtml(post.excerpt || post.content || "").toLowerCase();
      return (
        title.includes(query) ||
        excerpt.includes(query) ||
        categoryLabel.toLowerCase().includes(query)
      );
    });
  }, [posts, searchQuery, selectedCategory]);

  const handleImageError = (postKey) => {
    setFailedImages((prev) => ({ ...prev, [postKey]: true }));
  };

  return (
    <div className="blogs-container">
      {/* HERO SECTION */}
      <section className="blogs-hero">
        <div className="blogs-hero-inner">
          <span className="blogs-hero-badge">FINANCIAL INSIGHTS &amp; UPDATES</span>
          <h1>Insights &amp; Knowledge Hub</h1>
          <p>
            Explore expert perspectives, practical financial planning tips, and
            the latest trends to help you make smarter, more confident decisions.
          </p>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section className="blogs-section">
        <div className="blogs-wrapper">
          <div className="blogs-heading">
            <div>
              <h2>Latest Articles</h2>
              <p>
                Stay informed with curated guides on finance, investments, and
                growth.
              </p>
            </div>

            {!loading && !error && posts.length > 0 && (
              <div className="blogs-search-box">
                <FaSearch className="blogs-search-icon" aria-hidden="true" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search blog articles"
                />
              </div>
            )}
          </div>

          {/* CATEGORY FILTER PILLS */}
          {!loading && !error && categories.length > 1 && (
            <div className="blogs-filters" role="tablist" aria-label="Blog categories">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`blogs-filter-pill ${
                    selectedCategory === category ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* LOADING SKELETON */}
          {loading && (
            <div className="blogs-grid" aria-busy="true" aria-label="Loading blog articles">
              {[1, 2, 3].map((item) => (
                <div className="blog-card blog-card-skeleton" key={item}>
                  <div className="skeleton-media" />
                  <div className="blog-content">
                    <div className="skeleton-line short" />
                    <div className="skeleton-line title" />
                    <div className="skeleton-line" />
                    <div className="skeleton-line medium" />
                    <div className="skeleton-line footer" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ERROR STATE */}
          {!loading && error && (
            <div className="blogs-state-card">
              <div className="blogs-state-icon error">
                <FaNewspaper aria-hidden="true" />
              </div>
              <h3>Could Not Load Articles</h3>
              <p>{error}</p>
              <button
                type="button"
                className="blogs-retry-btn"
                onClick={fetchPosts}
              >
                <FaRedo aria-hidden="true" /> Try Again
              </button>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && posts.length === 0 && (
            <div className="blogs-state-card">
              <div className="blogs-state-icon">
                <FaNewspaper aria-hidden="true" />
              </div>
              <h3>No Articles Published Yet</h3>
              <p>
                We are preparing fresh insights for you. Please check back soon!
              </p>
            </div>
          )}

          {/* NO SEARCH MATCHES */}
          {!loading && !error && posts.length > 0 && filteredPosts.length === 0 && (
            <div className="blogs-state-card">
              <div className="blogs-state-icon">
                <FaSearch aria-hidden="true" />
              </div>
              <h3>No Matching Articles</h3>
              <p>
                No posts matched your current search or category filter.
              </p>
              <button
                type="button"
                className="blogs-retry-btn"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* BLOG CARDS GRID */}
          {!loading && !error && filteredPosts.length > 0 && (
            <div className="blogs-grid">
              {filteredPosts.map((post, index) => {
                const postKey = post.id ?? post.slug ?? index;
                const postIdentifier = post.slug || post.id;
                const detailPath = `/blogs/${encodeURIComponent(postIdentifier)}`;
                const thumbnailUrl = getThumbnailUrl(post.thumbnail);
                const showImage = Boolean(thumbnailUrl && !failedImages[postKey]);
                const categoryLabel = getCategoryLabel(post.category);
                const publishedDate = formatBlogDate(
                  post.published_at || post.created_at,
                  "Recent"
                );
                const readTime = estimateReadTime(post);
                const excerptText =
                  (post.excerpt && post.excerpt.trim()) ||
                  stripHtml(post.content || "").slice(0, 150) ||
                  "Read the full article to explore key takeaways and insights.";

                return (
                  <article className="blog-card" key={postKey}>
                    <Link
                      to={detailPath}
                      state={{ post }}
                      className="blog-media-link"
                      aria-label={`Read ${post.title}`}
                    >
                      {showImage ? (
                        <img
                          src={thumbnailUrl}
                          alt={post.title}
                          className="blog-image"
                          loading="lazy"
                          onError={() => handleImageError(postKey)}
                        />
                      ) : (
                        <div className="blog-image-fallback">
                          <FaNewspaper aria-hidden="true" />
                          <span>{categoryLabel || "Dharma Fin Solution"}</span>
                        </div>
                      )}

                      {categoryLabel && (
                        <span className="blog-category-badge">
                          {categoryLabel}
                        </span>
                      )}
                    </Link>

                    <div className="blog-content">
                      <div className="blog-meta">
                        <span className="blog-meta-item">
                          <FaCalendarAlt aria-hidden="true" />
                          {publishedDate}
                        </span>
                        {readTime && (
                          <span className="blog-meta-item">
                            <FaClock aria-hidden="true" />
                            {readTime}
                          </span>
                        )}
                      </div>

                      <h3>
                        <Link to={detailPath} state={{ post }}>
                          {post.title}
                        </Link>
                      </h3>

                      <p className="blog-description">{excerptText}</p>

                      <div className="blog-card-footer">
                        <Link
                          to={detailPath}
                          state={{ post }}
                          className="blog-btn"
                        >
                          Read Article <FaArrowRight aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="blogs-cta">
        <div className="blogs-cta-inner">
          <h2>Need Personalized Financial Guidance?</h2>
          <p>
            Speak with our advisory team to align your savings, investments, and
            protection plans with your long-term goals.
          </p>
          <Link to="/contact" className="blog-contact-btn">
            Contact Us <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Blogs;
