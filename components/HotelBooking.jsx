import { useState } from "react";
import "./../css/HotelBooking.css";

const hotels = [
  {
    id: 1,
    name: "Serena Hotel",
    city: "Islamabad",
    rating: 4.8,
    price: 22000,
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Pearl Continental",
    city: "Lahore",
    rating: 4.7,
    price: 18000,
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Shangrila Resort",
    city: "Skardu",
    rating: 4.9,
    price: 15000,
    img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Movenpick Hotel",
    city: "Karachi",
    rating: 4.6,
    price: 20000,
    img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Hunza Serena Inn",
    city: "Hunza",
    rating: 4.8,
    price: 14000,
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Ramada Hotel",
    city: "Murree",
    rating: 4.5,
    price: 13000,
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop",
  },
];

export default function HotelBooking() {
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    rooms: 1,
    notes: "",
  });

  const [errors, setErrors] = useState({});

  const handleBookClick = (hotel) => {
    setSelectedHotel(hotel);
    setSubmitted(false);
    setErrors({});
    setFormData({
      name: "",
      email: "",
      phone: "",
      checkIn: "",
      checkOut: "",
      guests: 1,
      rooms: 1,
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
    if (!formData.checkIn) errs.checkIn = "Check-in date is required";
    if (!formData.checkOut) errs.checkOut = "Check-out date is required";
    if (
      formData.checkIn &&
      formData.checkOut &&
      formData.checkOut <= formData.checkIn
    ) {
      errs.checkOut = "Check-out must be after check-in";
    }
    if (!formData.guests || formData.guests < 1) errs.guests = "At least 1 guest required";
    if (!formData.rooms || formData.rooms < 1) errs.rooms = "At least 1 room required";
    return errs;
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const errs = validate();
  setErrors(errs);

  if (Object.keys(errs).length !== 0) return;

  try {
    const res = await fetch("http://localhost:5000/api/hotels/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_name: formData.name,
        user_email: formData.email,
        user_phone: formData.phone,
        hotel_name: selectedHotel.name,
        check_in: formData.checkIn,
        check_out: formData.checkOut,
        guests: formData.guests,
        rooms: formData.rooms,
        price_per_night: selectedHotel.price,
        notes: formData.notes,
      }),
    });

    const data = await res.json();

    if (res.status === 201) {
      console.log("Booking saved:", data);
      setSubmitted(true);
    } else {
      alert(data.error || "Booking failed");
    }

  } catch (error) {
    console.error("Error:", error);
    alert("Server not responding");
  }
};

  const closeModal = () => {
    setSelectedHotel(null);
    setSubmitted(false);
  };

  const calcNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const inDate = new Date(formData.checkIn);
    const outDate = new Date(formData.checkOut);
    const diff = (outDate - inDate) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  };

  const nights = calcNights();
  const totalPrice = selectedHotel ? nights * selectedHotel.price : 0;

  return (
    <section className="hotel-section" id="hotel-booking">
        <span className="hotel-tag">✦ Hotel Booking</span>

        <h2 className="hotel-title">
          Find Your <span>Stay</span>
        </h2>

        <p className="hotel-subtitle">
          Handpicked hotels and resorts across Pakistan for every budget and
          travel style.
        </p>

        <div className="hotel-grid">
          {hotels.map((hotel) => (
            <div className="hotel-card" key={hotel.id}>
              <div className="hotel-img-wrapper">
                <img src={hotel.img} alt={hotel.name} />
                <span className="hotel-rating">⭐ {hotel.rating}</span>
              </div>

              <div className="hotel-info">
                <h3>{hotel.name}</h3>
                <p className="hotel-city">📍 {hotel.city}</p>

                <div className="hotel-footer">
                  <div className="hotel-price">
                    Rs {hotel.price.toLocaleString()}
                    <span> / night</span>
                  </div>

                  <button
                    className="book-btn"
                    onClick={() => handleBookClick(hotel)}
                  >
                    Book Hotel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MODAL */}
        {selectedHotel && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <span className="close" onClick={closeModal}>✖</span>

              {!submitted ? (
                <>
                  <h2 className="modal-title">Book {selectedHotel.name}</h2>
                  <p className="modal-subtitle">
                    Fill in your details and our team will confirm your reservation shortly.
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
                        <label>Check-in</label>
                        <input
                          type="date"
                          name="checkIn"
                          value={formData.checkIn}
                          onChange={handleChange}
                        />
                        {errors.checkIn && <span className="error">{errors.checkIn}</span>}
                      </div>

                      <div className="form-group">
                        <label>Check-out</label>
                        <input
                          type="date"
                          name="checkOut"
                          value={formData.checkOut}
                          onChange={handleChange}
                        />
                        {errors.checkOut && <span className="error">{errors.checkOut}</span>}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Guests</label>
                        <input
                          type="number"
                          name="guests"
                          min="1"
                          value={formData.guests}
                          onChange={handleChange}
                        />
                        {errors.guests && <span className="error">{errors.guests}</span>}
                      </div>

                      <div className="form-group">
                        <label>Rooms</label>
                        <input
                          type="number"
                          name="rooms"
                          min="1"
                          value={formData.rooms}
                          onChange={handleChange}
                        />
                        {errors.rooms && <span className="error">{errors.rooms}</span>}
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Additional Notes (optional)</label>
                      <textarea
                        name="notes"
                        placeholder="Any special requests..."
                        value={formData.notes}
                        onChange={handleChange}
                        rows={3}
                      />
                    </div>

                    <div className="form-summary">
                      <span>Hotel</span>
                      <strong>{selectedHotel.name}</strong>
                      <span>Nights</span>
                      <strong>{nights || "-"}</strong>
                      <span>Rate</span>
                      <strong>Rs {selectedHotel.price.toLocaleString()} / night</strong>
                      <span>Total</span>
                      <strong>Rs {totalPrice.toLocaleString()}</strong>
                    </div>

                    <button type="submit" className="submit-btn">
                      Confirm Booking
                    </button>
                  </form>
                </>
              ) : (
                <div className="success-message">
                  <div className="success-icon">✔</div>
                  <h2>Booking Submitted Successfully!</h2>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. Your reservation
                    at <strong>{selectedHotel.name}</strong> for{" "}
                    <strong>{nights} night(s)</strong> has been received. Our
                    team will contact you at <strong>{formData.phone}</strong>{" "}
                    to confirm.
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