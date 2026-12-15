import React, { useCallback, useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import axios from "axios";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaNewspaper,
  FaRedo,
  FaUser,
} from "react-icons/fa";
import "../Css/BlogDetails.css";
import {
  API_BASE_URL,
  estimateReadTime,
  extractPostsList,
  extractSinglePost,
  formatBlogDate,
  getCategoryLabel,
  getThumbnailUrl,
} from "../utils/blogHelpers";

function BlogDetails() {
  const { slug, id } = useParams();
  const location = useLocation();
  const identifier = slug || id;

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);

  const fetchPost = useCallback(async () => {
    if (!identifier) {
      setPost(null);
      setError("Invalid blog article link.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    setImageFailed(false);

    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/blog-posts/${encodeURIComponent(identifier)}`
      );
      const fetchedPost = extractSinglePost(res.data);

      if (fetchedPost) {
        setPost(fetchedPost);
        return;
      }

      setPost(null);
      setError("This blog article could not be found.");
    } catch (err) {
      // Fallback: if the endpoint 404s (e.g. backend lookup expects id vs slug),
      // check navigation state or match against the posts list endpoint.
      const statePost = location.state?.post;
      if (statePost && (statePost.content || statePost.excerpt)) {
        setPost(statePost);
        return;
      }

      if (err?.response?.status === 404) {
        try {
          const listRes = await axios.get(`${API_BASE_URL}/api/blog-posts`);
          const allPosts = extractPostsList(listRes.data);
          const matched = allPosts.find(
            (item) =>
              item.slug === identifier ||
              String(item.id) === String(identifier)
          );
          if (matched) {
            setPost(matched);
            return;
          }
        } catch (fallbackErr) {
          console.error("Fallback blog list lookup failed:", fallbackErr);
        }
        setError("We could not find the article you are looking for.");
      } else {
        console.error("Failed to fetch blog details:", err);
        setError(
          "Unable to load this article right now. Please check your connection and try again."
        );
      }
      setPost(null);
    } finally {
      setLoading(false);
    }
  }, [identifier, location.state]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  if (loading) {
    return (
      <div className="blog-details-container">
        <section className="blog-details-hero">
          <div className="blog-details-hero-inner">
            <div className="details-skeleton-pill" />
            <div className="details-skeleton-title" />
            <div className="details-skeleton-title short" />
            <div className="details-skeleton-meta" />
          </div>
        </section>
        <div className="blog-details-image-container">
          <div className="details-skeleton-image" />
        </div>
        <article className="blog-details-content">
          <div className="details-skeleton-line" />
          <div className="details-skeleton-line" />
          <div className="details-skeleton-line medium" />
          <div className="details-skeleton-line" />
          <div className="details-skeleton-line short" />
        </article>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="blog-details-container">
        <div className="blog-not-found">
          <div className="blog-not-found-card">
            <div className="blog-not-found-icon">
              <FaNewspaper aria-hidden="true" />
            </div>
            <h2>Article Unavailable</h2>
            <p>{error || "The requested blog post could not be found."}</p>
            <div className="blog-not-found-actions">
              <button
                type="button"
                className="blog-retry-btn"
                onClick={fetchPost}
              >
                <FaRedo aria-hidden="true" /> Try Again
              </button>
              <Link to="/blogs" className="blog-back-btn">
                <FaArrowLeft aria-hidden="true" /> Back to Blogs
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const categoryLabel = getCategoryLabel(post.category);
  const publishedDate = formatBlogDate(
    post.published_at || post.created_at,
    "Recent"
  );
  const readTime = estimateReadTime(post);
  const authorName =
    typeof post.author === "object" ? post.author?.name : post.author;
  const thumbnailUrl = getThumbnailUrl(post.thumbnail);
  const hasVisibleImage = Boolean(thumbnailUrl && !imageFailed);
  const rawContent = post.content || "";
  const hasHtmlContent = /<[a-z][\s\S]*>/i.test(rawContent);

  return (
    <div className="blog-details-container">
      {/* BLOG HERO */}
      <section className="blog-details-hero">
        <div className="blog-details-hero-inner">
          <Link to="/blogs" className="blog-hero-back-link">
            <FaArrowLeft aria-hidden="true" /> Back to All Articles
          </Link>

          {categoryLabel && (
            <div>
              <span className="blog-details-category">{categoryLabel}</span>
            </div>
          )}

          <h1>{post.title}</h1>

          <div className="blog-details-meta">
            <span className="blog-details-meta-item">
              <FaCalendarAlt aria-hidden="true" />
              Published on {publishedDate}
            </span>
            {readTime && (
              <span className="blog-details-meta-item">
                <FaClock aria-hidden="true" />
                {readTime}
              </span>
            )}
            {authorName && (
              <span className="blog-details-meta-item">
                <FaUser aria-hidden="true" />
                {authorName}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* BLOG THUMBNAIL */}
      {hasVisibleImage && (
        <div className="blog-details-image-container">
          <img
            src={thumbnailUrl}
            alt={post.title}
            className="blog-details-image"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}

      {/* BLOG CONTENT */}
      <div className="blog-details-content-wrap">
        <article
          className={`blog-details-content ${
            hasVisibleImage ? "" : "blog-details-content--no-image"
          }`}
        >
          {post.excerpt && (
            <div className="blog-details-lead">
              <p>{post.excerpt}</p>
            </div>
          )}

          {rawContent ? (
            hasHtmlContent ? (
              <div
                className="blog-details-body"
                dangerouslySetInnerHTML={{ __html: rawContent }}
              />
            ) : (
              <div className="blog-details-body">
                {rawContent
                  .split(/\n{2,}/)
                  .map((paragraph) => paragraph.trim())
                  .filter(Boolean)
                  .map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
              </div>
            )
          ) : (
            <div className="blog-details-body">
              <p>
                Detailed content for this article is currently being updated.
              </p>
            </div>
          )}

          <div className="blog-details-footer">
            <Link to="/blogs" className="blog-back-btn">
              <FaArrowLeft aria-hidden="true" /> Back to Blogs
            </Link>

            <Link to="/contact" className="blog-consult-btn">
              Talk to an Advisor <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

export default BlogDetails;
