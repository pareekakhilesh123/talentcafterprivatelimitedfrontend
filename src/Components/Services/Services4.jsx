import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Services4 = ({ limit }) => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const url = limit
      ? "http://localhost:5000/api/services/home"  
      : "http://localhost:5000/api/services/public"; 

    const res = await axios.get(url);
    setServices(res.data);
  };

  return (
    <section className="agk-services mt-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title mb-60 text-center">
              <span className="sub-title">Our Service</span>
              <h2>Top Services We Offer</h2>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            {services.map((service) => (
              <div key={service.id} className="agenko-card-item style-two mb-10">
                <div className="thumbnail">
                  <img
                    src={`http://localhost:5000${service.image_small}`}
                    alt={service.title}
                  />
                </div>

                <div className="card-title">
                  <h2>
                    <Link to={`/service/${service.id}`}>
                      {service.title}
                    </Link>
                  </h2>
                  <h4>{service.sub_title}</h4>
                </div>

                <div className="content">
                  <p>{service.short_description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services4;
