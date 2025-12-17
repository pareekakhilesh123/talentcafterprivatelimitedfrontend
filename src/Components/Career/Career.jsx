import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Career() {
  const [careers, setCareers] = useState([]);

  useEffect(() => {
    fetchCareers();
  }, []);

  const fetchCareers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/careers/public"
      );
      setCareers(res.data);
    } catch (err) {
      console.error("Failed to load careers");
    }
  };

  return (
    <section className="agk-services gray-dark pt-130 pb-100">
      <div className="container">

        {/* HEADER (STATIC – SAME AS BEFORE) */}
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="section-title mb-65 pf_fadeup">
              <span className="sub-title">Careers</span>
              <h2>
                Build Your Career <br />
                With Growth & Opportunities
              </h2>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="text-box mb-60 pf_fadeup">
              <p>
                Join a workplace where your skills are valued, your ideas matter,
                and your career grows with real-world experience and learning.
              </p>
            </div>
          </div>
        </div>

        {/* CAREER LIST (DYNAMIC) */}
        <div className="row">
          {careers.map((career, index) => (
            <div className="col-lg-12" key={career.id}>
              <div className="agenko-card-item style-one mb-30 pf_fadeup">
                <div className="card-title">
                  <div className="sn-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="title">{career.title}</h3>
                </div>

                <div className="content">
                  <p>{career.short_description}</p>
                </div>

                <div className="card-button">
                  <Link
                    to={`/career/${career.id}`}
                    className="theme-btn style-one"
                  >
                    <span className="text-flip">
                      <span className="text">APPLY NOW</span>
                      <span className="text">APPLY NOW</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* EMPTY STATE */}
          {careers.length === 0 && (
            <p style={{ textAlign: "center" }}>
              No job openings available
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Career;
