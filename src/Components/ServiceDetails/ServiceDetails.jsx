import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ServiceDetails = () => {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchService();
  }, [id]);

  const fetchService = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/services/public/${id}`
      );
      setService(res.data);
    } catch (err) {
      console.error("Failed to load service");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="pt-130 pb-80">
        <div className="container">
          <h3>Loading...</h3>
        </div>
      </section>
    );
  }

  if (!service) {
    return (
      <section className="pt-130 pb-80">
        <div className="container">
          <h3>Service not found</h3>
        </div>
      </section>
    );
  }

  return (
    <section className="agenko-service-details pt-130 pb-80">
      <div className="container">
        <div className="service-details-wrapper">

          {/* LARGE IMAGE */}
          {service.image_large && (
            <div className="row">
              <div className="col-lg-12">
                <div className="agenko-iamge-box mb-70 pf_zoomIn">
                  <div className="agenko-image">
                    <img
                      src={`http://localhost:5000${service.image_large}`}
                      alt={service.title}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="row">
            {/* LEFT */}
            <div className="col-lg-6">
              <div className="agenko-content-box mb-50 pf_fadeup">
                <div className="section-title mb-40">
                  <span className="sub-title">Description</span>
                  <h2>{service.title}</h2>
                </div>

                <p>{service.short_description}</p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="col-lg-6">
              <div className="agenko-content-box mb-50 pf_fadeup">
                {/* HTML CONTENT */}
                <div
                  dangerouslySetInnerHTML={{
                    __html: service.content,
                  }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServiceDetails;
