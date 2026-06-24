import React, { useState } from "react";
import "./../css/Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGlobe,
  FaPaperPlane,
} from "react-icons/fa";

const cities = {
  Karachi: "https://www.google.com/maps?q=Karachi%20Pakistan&output=embed",
  Lahore: "https://www.google.com/maps?q=Lahore%20Pakistan&output=embed",
  Hunza: "https://www.google.com/maps?q=Hunza%20Valley%20Pakistan&output=embed",
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Karachi");

  const handleSubscribe = () => {
    if (!email) return alert("Enter email first!");
    alert(`Subscribed: ${email}`);
    setEmail("");
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="footer" id="contact">

      {/* TOP */}
      <div className="footer-container">

        <div className="footer-brand">
          <h2>
            Travel<span>Pakistan</span>
          </h2>
          <p>Explore Pakistan’s breathtaking landscapes and culture.</p>
        </div>

        {/* QUICK LINKS */}
        \<div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#destinations">Destinations</a></li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-newsletter">
          <h3>Newsletter</h3>

          <div className="newsletter-box">
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={handleSubscribe}>
              <FaPaperPlane />
            </button>
          </div>
        </div>

      </div>

      {/* MAP */}
      <div className="footer-map-section">

        <div className="map-buttons">
          {Object.keys(cities).map((c) => (
            <button
              key={c}
              className={city === c ? "active" : ""}
              onClick={() => setCity(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <iframe
          src={cities[city]}
          width="100%"
          height="220"
          style={{ border: 0 }}
          loading="lazy"
          title="Pakistan Map"
        />
      </div>

      {/* SOCIAL */}
      <div className="footer-social">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaGlobe /></a>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} TravelPakistan</p>
      </div>

    </footer>
  );
};

export default Footer;