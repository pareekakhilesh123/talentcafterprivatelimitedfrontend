import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  }, [slug]);

  const fetchBlog = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/blogs/slug/${slug}`
      );
      setBlog(res.data);
    } catch (err) {
      console.error("Failed to load blog");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="pt-130 pb-100">
        <div className="container">
          <h3>Loading...</h3>
        </div>
      </section>
    );
  }

  if (!blog) {
    return (
      <section className="pt-130 pb-100">
        <div className="container">
          <h3>Blog not found</h3>
        </div>
      </section>
    );
  }

  return (
    <section className="agenko-blog-detils pt-130 pb-100">
      <div className="container">
        <div className="row">
          {/* MAIN CONTENT */}
          <div className="col-xl-8">
            <div className="blog-details-wrapper">
              <div className="agenko-post-item pf_fadeup">
                <div className="main-post">
                  {/* FEATURED IMAGE */}
                  <div className="post-thumbnail">
                    {blog.featured_image && (
                      <img
                        src={`http://localhost:5000${blog.featured_image}`}
                        alt={blog.title}
                      />
                    )}
                  </div>

                  <div className="post-content">
                    {/* META */}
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

                    {/* TITLE */}
                    <h4 className="post-title">{blog.title}</h4>

                    {/* CONTENT (HTML from React Quill) */}
                    <div
                      dangerouslySetInnerHTML={{
                        __html: blog.content,
                      }}
                    />
                  </div>
                </div>

                {/* TAGS */}
                {blog.tags && (
                  <div className="entry-footer wow fadeInUp">
                    <div className="tag-links">
                      <span>Tag:</span>
                      {blog.tags.split(",").map((tag, i) => (
                        <a key={i} href="#">
                          {tag.trim()}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SIDEBAR (STATIC for now) */}
          <div className="col-xl-4">
            <div className="sidebar-widget-area">
              <div className="sidebar-widget sidebar-search-widget d-none mb-30">
                <div className="widget-content">
                  <h4 className="sidebar-title">Search</h4>
                  <input
                    type="search"
                    className="form_control"
                    placeholder="Search here..."
                  />
                </div>
              </div>

              <div className="sidebar-widget sidebar-tag-widget mb-30">
                <div className="widget-content">
                  <h4 className="sidebar-title">Tags</h4>
                  <div className="tagcloud">
                    {blog.tags &&
                      blog.tags.split(",").map((tag, i) => (
                        <a key={i} href="#">
                          {tag.trim()}
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* END SIDEBAR */}
        </div>
      </div>
    </section>
  );
};

export default BlogDetails;
