
import React from "react";
import { useParams, Link } from "react-router-dom";
import "../Css/BlogDetails.css";
import blogs from "../Data/Blogsdata";

function BlogDetails() {
  const { id } = useParams();

  // Find the specific blog using its ID
  const blog = blogs.find((item) => item.id === Number(id));

  // If blog does not exist
  if (!blog) {
    return (
      <div className="blog-not-found">
        <h2>Blog Not Found</h2>
        <Link to="/blogs">Back to Blogs</Link>
      </div>
    );
  }

  return (
    <div className="blog-details-container">

      {/* BLOG HERO */}
      <section className="blog-details-hero">
        <span className="blog-details-category">
          {blog.category}
        </span>

        <h1>{blog.title}</h1>

        <p className="blog-details-date">
          Published on {blog.date}
        </p>
      </section>

      {/* BLOG IMAGE */}
      <div className="blog-details-image-container">
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-details-image"
        />
      </div>

      {/* BLOG FULL CONTENT */}
      <section className="blog-details-content">

        <h2>Introduction</h2>
        <p>{blog.description}</p>

        <div className="blog-full-description">
          {blog.details.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="blog-details-conclusion">
          <h2>Conclusion</h2>
          <p>{blog.conclusion}</p>
        </div>

        {/* BACK BUTTON */}
        <Link to="/blogs" className="blog-back-btn">
          ← Back to Blogs
        </Link>

      </section>

    </div>
  );
}

export default BlogDetails;
