import React from "react";
import "./../css/Services.css";

import {
  FaMapMarkedAlt,
  FaHotel,
  FaCar,
  FaCompass,
  FaMountain,
  FaPhoneAlt,
} from "react-icons/fa";

const services = [
  {
    title: "Tour Planning",
    desc: "We create complete travel plans for your perfect trip.",
    icon: <FaMapMarkedAlt />,
    featured: true,
  },
  {
    title: "Hotel Booking",
    desc: "Find and book the best hotels at affordable prices.",
    icon: <FaHotel />,
  },
  {
    title: "Transport",
    desc: "Comfortable and safe transport for all destinations.",
    icon: <FaCar />,
  },
  {
    title: "Guided Tours",
    desc: "Professional guides for a better travel experience.",
    icon: <FaCompass />,
  },
  {
    title: "Adventure Trips",
    desc: "Explore mountains, valleys, and thrilling adventures.",
    icon: <FaMountain />,
  },
  {
    title: "24/7 Support",
    desc: "We are always available to help you anytime.",
    icon: <FaPhoneAlt />,
  },
];

const Services = () => {
  return (
    <section className="services-section" id="services">
      <span className="services-tag">✦ What We Offer</span>

      <h2 className="services-title">
        Our <span>Services</span>
      </h2>

      <p className="services-subtitle">
        Everything you need for a smooth, safe, and memorable journey across Pakistan.
      </p>

      <div className="services-grid">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            {item.featured && <span className="badge">Popular</span>}

            <div className="service-icon">{item.icon}</div>

            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;