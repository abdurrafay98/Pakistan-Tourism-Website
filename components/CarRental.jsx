import { useState } from "react";
import "./../css/CarRental.css";

const cars = [
  {
    id: 1,
    name: "Toyota Corolla",
    type: "Sedan",
    seats: 4,
    price: 6000,
    img: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Honda Civic",
    type: "Sedan",
    seats: 4,
    price: 7000,
    img: "https://images.unsplash.com/photo-1634737581963-5a22ba471961?q=80&w=943&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Toyota Hiace",
    type: "Van",
    seats: 12,
    price: 12000,
    img: "https://images.unsplash.com/photo-1650807486050-a142ea418b19?q=80&w=327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Ds",
  },
  {
    id: 4,
    name: "Toyota Land Cruiser",
    type: "SUV",
    seats: 6,
    price: 18000,
    img: "https://images.unsplash.com/photo-1491422433900-4e19887b7b21?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    name: "Toyota Fortuner",
    type: "SUV",
    seats: 7,
    price: 15000,
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=600&auto=format&fit=crop",
  },
    {
    id: 7,
    name: "Honda BRV",
    type: "Hatchback",
    seats: 4,
    price: 4000,
    img: "https://images.unsplash.com/photo-1675582832382-dbb013dd03b7?q=80&w=327&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
    {
    id: 8,
    name: "kia sportage",
    type: "Hatchback",
    seats: 4,
    price: 4000,
    img: "https://images.unsplash.com/photo-1602830364184-bcb58aa7d374?q=80&w=1102&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  }
];

export default function CarRental() {
  const [selectedCar, setSelectedCar] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pickupCity: "",
    pickupDate: "",
    returnDate: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});

  const handleBookClick = (car) => {
    setSelectedCar(car);
    setSubmitted(false);
    setErrors({});
    setFormData({
      name: "",
      email: "",
      phone: "",
      pickupCity: "",
      pickupDate: "",
      returnDate: "",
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
    if (!formData.pickupCity.trim()) errs.pickupCity = "Pickup city is required";
    if (!formData.pickupDate) errs.pickupDate = "Pickup date is required";
    if (!formData.returnDate) errs.returnDate = "Return date is required";
    if (
      formData.pickupDate &&
      formData.returnDate &&
      formData.returnDate < formData.pickupDate
    ) {
      errs.returnDate = "Return date cannot be before pickup date";
    }
    return errs;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await fetch("http://localhost:5000/api/cars/book", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
 body: JSON.stringify({
  car_id: selectedCar.id,   // 🔥 REQUIRED
  user_name: formData.name,
  user_email: formData.email,
  user_phone: formData.phone,
  pickup_date: formData.pickupDate,
  return_date: formData.returnDate,
  price_per_day: selectedCar.price
})
  });

  const data = await res.json();

  if (res.status === 201) {
    setSubmitted(true);
  } else {
    alert(data.error || "Car booking failed");
  }
};

  const closeModal = () => {
    setSelectedCar(null);
    setSubmitted(false);
  };

  return (
    <section className="carrental-section" id="car-rental">
      <span className="carrental-tag">✦ Car Rental</span>

      <h2 className="carrental-title">
        Book Your <span>Ride</span>
      </h2>

      <p className="carrental-subtitle">
        Choose from a wide range of well-maintained vehicles for a comfortable
        and safe journey across Pakistan.
      </p>

      <div className="carrental-grid">
        {cars.map((car) => (
          <div className="car-card" key={car.id}>
            <div className="car-img-wrapper">
              <img src={car.img} alt={car.name} />
              <span className="car-type">{car.type}</span>
            </div>

            <div className="car-info">
              <h3>{car.name}</h3>
              <p className="car-seats">👤 {car.seats} Seats</p>

              <div className="car-footer">
                <div className="car-price">
                  Rs {car.price.toLocaleString()}
                  <span> / day</span>
                </div>

                <button
                  className="book-btn"
                  onClick={() => handleBookClick(car)}
                >
                  Book Car
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedCar && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeModal}>✖</span>

            {!submitted ? (
              <>
                <h2 className="modal-title">Book {selectedCar.name}</h2>
                <p className="modal-subtitle">
                  Fill in your details and our team will confirm your booking shortly.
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

                  <div className="form-group">
                    <label>Pickup City</label>
                    <input
                      type="text"
                      name="pickupCity"
                      placeholder="e.g. Karachi"
                      value={formData.pickupCity}
                      onChange={handleChange}
                    />
                    {errors.pickupCity && <span className="error">{errors.pickupCity}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Pickup Date</label>
                      <input
                        type="date"
                        name="pickupDate"
                        value={formData.pickupDate}
                        onChange={handleChange}
                      />
                      {errors.pickupDate && <span className="error">{errors.pickupDate}</span>}
                    </div>

                    <div className="form-group">
                      <label>Return Date</label>
                      <input
                        type="date"
                        name="returnDate"
                        value={formData.returnDate}
                        onChange={handleChange}
                      />
                      {errors.returnDate && <span className="error">{errors.returnDate}</span>}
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
                    <span>Selected Car</span>
                    <strong>{selectedCar.name}</strong>
                    <span>Rate</span>
                    <strong>Rs {selectedCar.price.toLocaleString()} / day</strong>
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
                  Thank you, <strong>{formData.name}</strong>. Your booking
                  request for the <strong>{selectedCar.name}</strong> has been
                  received. Our team will contact you shortly at{" "}
                  <strong>{formData.phone}</strong> to confirm your trip.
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