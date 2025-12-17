import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Blog4 = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/blogs/public"
      );
      setBlogs(res.data);
    } catch (err) {
      console.error("Failed to load blogs");
    }
  };

  return (
    <section className="agenko-blog-grid pt-130 pb-80">
      <div className="container">
        <div className="row">
          {blogs.map((blog) => (
            <div key={blog.id} className="col-xl-4 col-md-6 col-sm-12">
              <div className="agenko-blog-item style-four mb-40 pf_fadeup">
                <div className="post-thumbnail">
                  {blog.featured_image && (
                    <img
                      src={`http://localhost:5000${blog.featured_image}`}
                      alt={blog.title}
                    />
                  )}
                </div>

                <div className="post-content">
                  <div className="post-meta">
                    <span>
                      <i className="bi bi-person"></i>
                      {blog.author || "Admin"}
                    </span>
                    <span>
                      <i className="bi bi-calendar-fill"></i>
                      {new Date(blog.created_at).toDateString()}
                    </span>
                  </div>

                  <h4 className="title">
                    <Link to={`/blog/${blog.slug}`}>
                      {blog.title}
                    </Link>
                  </h4>

                  <p>
                    {blog.short_description?.slice(0, 100)}...
                  </p>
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

export default Blog4;
