import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CareerDetails = () => {
  const { id } = useParams();

  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);

  // apply form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [resume, setResume] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  /* 🔹 FETCH CAREER DETAILS */
  useEffect(() => {
    fetchCareer();
  }, [id]);

  const fetchCareer = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/careers/public/${id}`
      );
      setCareer(res.data);
    } catch (err) {
      console.error("Failed to load career");
    } finally {
      setLoading(false);
    }
  };

  /* 🔹 FORM HANDLERS */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = new FormData();
      data.append("career_id", id);
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("message", formData.message);
      if (resume) data.append("resume", resume);

      await axios.post(
        "http://localhost:5000/api/job-applications/apply",
        data
      );

      setSuccess("Application submitted successfully");
      setFormData({ name: "", email: "", message: "" });
      setResume(null);
    } catch (err) {
      alert("Failed to submit application");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return null;
  if (!career) return <h3>Career not found</h3>;

  return (
    <section className="agenko-service-details pt-130 pb-80">
      <div className="container">
        <div className="service-details-wrapper">

          {/* LARGE IMAGE */}
          {career.banner_image && (
            <div className="row">
              <div className="col-lg-12">
                <div className="agenko-iamge-box mb-70 pf_zoomIn">
                  <div className="agenko-image">
                    <img
                      src={`http://localhost:5000${career.banner_image}`}
                      alt={career.title}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="row">

            {/* LEFT : CAREER CONTENT */}
            <div className="col-lg-8">
              <div className="agenko-content-box mb-50 pf_fadeup">
                <div className="section-title mb-40">
                  <span className="sub-title">Career Opportunity</span>
                  <h2>{career.title}</h2>
                </div>

                <p>{career.short_description}</p>

                <div
                  dangerouslySetInnerHTML={{
                    __html: career.description,
                  }}
                />
              </div>
            </div>

            {/* RIGHT : APPLY FORM */}
            <div className="col-lg-4">
              <div className="sidebar-widget-area">
                <div className="sidebar-widget mb-30 wow fadeInDown">
                  <div className="widget-content">
                    <h4 className="sidebar-title">
                      Apply For This Job
                    </h4>
                    <p className="mb-15">
                      Fill the form below to apply for this position
                    </p>

                    {success && (
                      <p className="text-success">{success}</p>
                    )}

                    <form
                      className="agenko-contact-form style-one"
                      onSubmit={handleSubmit}
                    >
                      <div className="form-group">
                        <input
                          type="text"
                          name="name"
                          className="form_control"
                          placeholder="Full Name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <input
                          type="email"
                          name="email"
                          className="form_control"
                          placeholder="Email Address"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <input
                          type="file"
                          className="form_control"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) =>
                            setResume(e.target.files[0])
                          }
                          required
                        />
                        <small className="d-block mt-1">
                          Upload Resume (PDF / DOC)
                        </small>
                      </div>

                      <div className="form-group">
                        <textarea
                          name="message"
                          className="form_control"
                          rows="3"
                          placeholder="Short Message (Optional)"
                          value={formData.message}
                          onChange={handleChange}
                        ></textarea>
                      </div>

                      <div className="form-group">
                        <button
                          type="submit"
                          className="theme-btn style-two w-100"
                          disabled={submitting}
                        >
                          {submitting
                            ? "Submitting..."
                            : "Apply Now"}
                        </button>
                      </div>
                    </form>

                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerDetails;
