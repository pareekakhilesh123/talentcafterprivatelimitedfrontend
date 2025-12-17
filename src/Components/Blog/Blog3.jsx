import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Blog3 = ({ paddingTop }) => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/blogs/public"
      );
      setBlogs(res.data.slice(0, 2)); // latest 2 blogs
    } catch (error) {
      console.error("Failed to load blogs");
    }
  };

  return (
    <section className={paddingTop}>
      <div className="container">
        {/* HEADER */}
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="section-title mb-50 pf_fadeup">
              <span className="sub-title">Latest Blogs</span>
              <h2>
                Expert Insights and News
                <br />
                Stay Ahead with Us
              </h2>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="text-box mb-40 pf_fadeup">
              <p>
                Explore expert insights, industry trends, and the latest digital
                news to keep your business informed and ahead of the competition
              </p>
            </div>
          </div>
        </div>

        {/* BLOG LIST */}
        <div className="row">
          {blogs.map((blog) => (
            <div key={blog.id} className="col-lg-6">
              <div className="agenko-blog-item style-three mb-40 pf_fadeup">
                <div className="post-thumbnail">
                  {blog.featured_image && (
                    <img
                      src={`http://localhost:5000${blog.featured_image}`}
                      alt={blog.title}
                    />
                  )}
                </div>

                <div className="post-content-wrap">
                  <div className="post-content">
                    <div className="post-meta">
                      <span>
                        <Link to={`/category/${blog.category}`}>
                          {blog.category || "General"}
                        </Link>
                      </span>
                      <span>
                        {new Date(blog.created_at).toDateString()}
                      </span>
                    </div>

                    <h4 className="title">
                      <Link to={`/blog/${blog.slug}`}>
                        {blog.title}
                      </Link>
                    </h4>
                  </div>

                  <div className="post-button">
                    <Link
                      to={`/blog/${blog.slug}`}
                      className="icon-btn style-one"
                    >
                      <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {blogs.length === 0 && (
            <p style={{ color: "#fff" }}>No blogs found</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Blog3;
