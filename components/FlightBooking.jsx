import { useState } from "react";
import "./../css/FlightBooking.css";

const flights = [
  {
    id: 1,
    airline: "PIA",
    from: "Karachi",
    to: "Islamabad",
    duration: "2h 10m",
    departure: "08:00 AM",
    arrival: "10:10 AM",
    price: 18500,
    img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    airline: "Airblue",
    from: "Lahore",
    to: "Karachi",
    duration: "2h 00m",
    departure: "11:30 AM",
    arrival: "01:30 PM",
    price: 16500,
    img: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    airline: "Serene Air",
    from: "Islamabad",
    to: "Skardu",
    duration: "1h 10m",
    departure: "07:00 AM",
    arrival: "08:10 AM",
    price: 22000,
    img: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    airline: "PIA",
    from: "Karachi",
    to: "Quetta",
    duration: "1h 35m",
    departure: "02:15 PM",
    arrival: "03:50 PM",
    price: 17000,
    img: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 5,
    airline: "Airsial",
    from: "Lahore",
    to: "Peshawar",
    duration: "1h 05m",
    departure: "05:45 PM",
    arrival: "06:50 PM",
    price: 14500,
    img: "https://images.unsplash.com/photo-1615317779547-2078d82c549a?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    airline: "Airblue",
    from: "Islamabad",
    to: "Multan",
    duration: "1h 15m",
    departure: "09:20 AM",
    arrival: "10:35 AM",
    price: 15500,
    img: "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?q=80&w=600&auto=format&fit=crop",
  },
];

const classOptions = ["Economy", "Business", "First Class"];

export default function FlightBooking() {
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    passengers: 1,
    travelClass: "Economy",
    travelDate: "",
    tripType: "One Way",
    notes: "",
  });

  const [errors, setErrors] = useState({});

  const handleBookClick = (flight) => {
    setSelectedFlight(flight);
    setSubmitted(false);
    setErrors({});
    setFormData({
      name: "",
      email: "",
      phone: "",
      passengers: 1,
      travelClass: "Economy",
      travelDate: "",
      tripType: "One Way",
      notes: "",
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Full name is required";
    if (!formData.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errs.email = "Enter a valid email";
    }
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    if (!formData.travelDate) errs.travelDate = "Travel date is required";
    if (!formData.passengers || formData.passengers < 1)
      errs.passengers = "At least 1 passenger required";
    return errs;
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await fetch("http://localhost:5000/api/flights/book", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
body: JSON.stringify({
  user_name: formData.name,
  user_email: formData.email,
  user_phone: formData.phone,

  flight_id: selectedFlight.id,   // 🔥 REQUIRED FIX

  airline: selectedFlight.airline,
  from_city: selectedFlight.from,
  to_city: selectedFlight.to,

  trip_type: formData.tripType === "Round Trip" ? "round_trip" : "one_way",
  seat_class: formData.travelClass.toLowerCase(),

  num_adults: formData.passengers,
  num_children: 0,
  num_infants: 0,

  departure_date: formData.travelDate,

  total_amount: total
})
  });

  const data = await res.json();

  if (res.status === 201) {
    setSubmitted(true);
  } else {
    alert(data.error || "Flight booking failed");
  }
};

  const closeModal = () => {
    setSelectedFlight(null);
    setSubmitted(false);
  };

  const total = selectedFlight
    ? selectedFlight.price * (Number(formData.passengers) || 1) *
      (formData.tripType === "Round Trip" ? 2 : 1)
    : 0;

  return (
    <section className="flight-section" id="flight-booking">
        <span className="flight-tag">✦ Flight Booking</span>

        <h2 className="flight-title">
          Book Your <span>Flight</span>
        </h2>

        <p className="flight-subtitle">
          Compare and book the cheapest domestic flights across Pakistan with
          trusted airlines.
        </p>

        <div className="flight-list">
          {flights.map((flight) => (
            <div className="flight-card" key={flight.id}>
              <div className="flight-img-wrapper">
                <img src={flight.img} alt={flight.airline} />
              </div>

              <div className="flight-info">
                <div className="flight-airline">
                  <h3>{flight.airline}</h3>
                  <span className="flight-duration">⏱ {flight.duration}</span>
                </div>

                <div className="flight-route">
                  <div className="route-point">
                    <span className="route-time">{flight.departure}</span>
                    <span className="route-city">{flight.from}</span>
                  </div>

                  <div className="route-line">
                    <span className="dot-line"></span>
                    <span className="plane-icon">✈️</span>
                    <span className="dot-line"></span>
                  </div>

                  <div className="route-point right">
                    <span className="route-time">{flight.arrival}</span>
                    <span className="route-city">{flight.to}</span>
                  </div>
                </div>
              </div>

              <div className="flight-footer">
                <div className="flight-price">
                  Rs {flight.price.toLocaleString()}
                  <span> / person</span>
                </div>

                <button
                  className="book-btn"
                  onClick={() => handleBookClick(flight)}
                >
                  Book Flight
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL */}
        {selectedFlight && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <span className="close" onClick={closeModal}>✖</span>

              {!submitted ? (
                <>
                  <h2 className="modal-title">
                    Book {selectedFlight.airline} Flight
                  </h2>
                  <p className="modal-subtitle">
                    {selectedFlight.from} → {selectedFlight.to} •{" "}
                    {selectedFlight.departure} - {selectedFlight.arrival}
                  </p>

                  <form className="booking-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                      {errors.name && <span className="error">{errors.name}</span>}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Email</label>
                        <input
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                        />
                        {errors.email && <span className="error">{errors.email}</span>}
                      </div>

                      <div className="form-group">
                        <label>Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="03XX-XXXXXXX"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                        {errors.phone && <span className="error">{errors.phone}</span>}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Trip Type</label>
                        <select
                          name="tripType"
                          value={formData.tripType}
                          onChange={handleChange}
                        >
                          <option>One Way</option>
                          <option>Round Trip</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Class</label>
                        <select
                          name="travelClass"
                          value={formData.travelClass}
                          onChange={handleChange}
                        >
                          {classOptions.map((c) => (
                            <option key={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Travel Date</label>
                        <input
                          type="date"
                          name="travelDate"
                          value={formData.travelDate}
                          onChange={handleChange}
                        />
                        {errors.travelDate && <span className="error">{errors.travelDate}</span>}
                      </div>

                      <div className="form-group">
                        <label>Passengers</label>
                        <input
                          type="number"
                          name="passengers"
                          min="1"
                          value={formData.passengers}
                          onChange={handleChange}
                        />
                        {errors.passengers && <span className="error">{errors.passengers}</span>}
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Additional Notes (optional)</label>
                      <textarea
                        name="notes"
                        placeholder="Meal preference, seat preference, etc."
                        value={formData.notes}
                        onChange={handleChange}
                        rows={3}
                      />
                    </div>

                    <div className="form-summary">
                      <span>Route</span>
                      <strong>{selectedFlight.from} → {selectedFlight.to}</strong>
                      <span>Trip Type</span>
                      <strong>{formData.tripType}</strong>
                      <span>Class</span>
                      <strong>{formData.travelClass}</strong>
                      <span>Passengers</span>
                      <strong>{formData.passengers}</strong>
                      <span>Total</span>
                      <strong>Rs {total.toLocaleString()}</strong>
                    </div>

                    <button type="submit" className="submit-btn">
                      Confirm Booking
                    </button>
                  </form>
                </>
              ) : (
                <div className="success-message">
                  <div className="success-icon">✔</div>
                  <h2>Flight Booking Submitted!</h2>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. Your{" "}
                    <strong>{formData.tripType}</strong> booking on{" "}
                    <strong>{selectedFlight.airline}</strong> from{" "}
                    <strong>{selectedFlight.from}</strong> to{" "}
                    <strong>{selectedFlight.to}</strong> for{" "}
                    <strong>{formData.passengers} passenger(s)</strong> has
                    been received. We'll contact you at{" "}
                    <strong>{formData.phone}</strong> with e-tickets.
                  </p>
                  <button className="submit-btn" onClick={closeModal}>
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
  );
}