import "./../css/Option.css";
import { Link } from "react-router-dom";

export default function Option() {
  const options = [
    {
      icon: "🚗",
      title: "Car Rental",
      desc: "Book comfortable rides anywhere in Pakistan",
      path: "/car-rental",
    },
    {
      icon: "🏨",
      title: "Hotel Booking",
      desc: "Find best hotels & stays at best prices",
      path: "/hotel-booking",
    },
    {
      icon: "✈️",
      title: "Flight Booking",
      desc: "Get cheapest flights with easy booking",
      path: "/flight-booking",
    },
  ];

  return (
    <div className="option-wrapper">
      {options.map((item, index) => (
        <Link to={item.path} className="option-card" key={index}>
          <div className="option-icon">{item.icon}</div>

          <div className="option-content">
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>

          <div className="option-arrow">→</div>
        </Link>
      ))}
    </div>
  );
}