
import React from "react";
import { Link } from "react-router-dom";
import "../Css/Blogs.css";
import blogs from "../Data/Blogsdata";

function Blogs() {
  return (
    <div className="blogs-container">

      {/* HERO SECTION */}
      <section className="blogs-hero">
        <h1>Our Latest Blogs</h1>
        <p>
          Explore financial tips, investment ideas, and expert guidance
          to make smarter financial decisions.
        </p>
      </section>

      {/* BLOGS SECTION */}
      <section className="blogs-section">

        <div className="blogs-heading">
          <h2>Latest Articles</h2>
          <p>Learn more about managing and growing your money.</p>
        </div>

        <div className="blogs-grid">

          {blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>

              <img
                src={blog.image}
                alt={blog.title}
                className="blog-image"
              />

              <div className="blog-content">

                <span className="blog-category">
                  {blog.category}
                </span>

                <p className="blog-date">
                  {blog.date}
                </p>

                <h3>{blog.title}</h3>

                <p className="blog-description">
                  {blog.description}
                </p>

                {/* OPEN SPECIFIC BLOG */}
                <Link
                  to={`/blogs/${blog.id}`}
                  className="blog-btn"
                >
                  Read More →
                </Link>

              </div>
            </div>
          ))}

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="blogs-cta">
        <h2>Need Financial Guidance?</h2>

        <p>
          Contact our team to discuss your financial goals.
        </p>

        <Link
          to="/contact"
          className="blog-contact-btn"
        >
          Contact Us
        </Link>
      </section>

    </div>
  );
}

export default Blogs;
