import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Blog1 = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/blogs/public"
      );
      // sirf latest 2 blogs
      setBlogs(res.data.slice(0, 2));
    } catch (error) {
      console.error("Failed to load blogs");
    }
  };

  return (
    <section className="agk-blog pt-130 pb-90">
      <div className="container">
        {/* HEADER */}
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="section-title mb-50 text-lg-start text-center pf_fadeup">
              <span className="sub-title">Latest Articles</span>
              <h2>Stay Updated with Our Recent Articles</h2>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="agk-button float-lg-end mb-60 text-lg-end text-center pf_fadeup">
              <Link to="/blog" className="theme-btn style-one">
                <span className="text-flip">
                  <span className="text">View All Blogs</span>
                  <span className="text">View All Blogs</span>
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* BLOG LIST */}
        <div className="row">
          {blogs.map((blog) => (
            <div key={blog.id} className="col-xl-6">
              <div className="agenko-blog-item style-two mb-40 pf_fadeup">
                <div className="post-thumbnail">
                  {blog.featured_image && (
                    <img
                      src={`http://localhost:5000${blog.featured_image}`}
                      alt={blog.title}
                    />
                  )}
                </div>

                <div className="post-content">
                  <div className="post-categories">
                    <Link to={`/category/${blog.category}`}>
                      {blog.category || "General"}
                    </Link>
                  </div>

                  <h4 className="title">
                    <Link to={`/blog/${blog.slug}`}>
                      {blog.title}
                    </Link>
                  </h4>

                  <p>
                    {blog.short_description?.slice(0, 120)}...
                  </p>

                  <span>
                    {new Date(blog.created_at).toDateString()}
                  </span>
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

export default Blog1;
