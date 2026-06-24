import React, { useState } from "react";
import "./../css/Destination.css";
import "./../css/Popup.css";

const destinations = [
  {
    id: 1,
    name: "Karachi",
    img: "https://images.unsplash.com/photo-1606511490662-b2c5be7d95a1?q=80&w=825&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Lahore",
    img: "https://images.unsplash.com/photo-1603491656337-3b491147917c?q=80&w=876&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Islamabad",
    img: "https://images.unsplash.com/photo-1635016288720-c52507b9a717?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Skardu",
    img: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "Quetta",
    img: "https://images.unsplash.com/photo-1670145598460-493bc3902a88?q=80&w=1033&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Peshawar",
    img: "https://images.unsplash.com/photo-1679861445408-7fe086b45fe9?q=80&w=733&auto=format&fit=crop",
  },
  {
    id: 7,
    name: "Hunza",
    img: "https://images.unsplash.com/photo-1640881193563-b5f0bf20019a?q=80&w=436&auto=format&fit=crop",
  },
  {
    id: 8,
    name: "Murree",
    img: "https://images.unsplash.com/photo-1585654766816-8a9fe569d445?q=80&w=435&auto=format&fit=crop",
  },
  {
    id: 9,
    name: "Multan",
    img: "https://images.unsplash.com/photo-1602750053834-940c3c532604?q=80&w=483&auto=format&fit=crop",
  },
];

const Destination = () => {
  const [selectedPlace, setSelectedPlace] = useState(null);

  return (
    <section className="destination-section" id="destinations">

      {/* HEADER */}
      <span className="destination-tag">✦ Must Visit</span>

      <h2 className="destination-title">
        Top <span>Destinations</span>
      </h2>

      {/* GRID */}
      <div className="destination-grid">
        {destinations.map((place) => (
          <div
            className="destination-card"
            key={place.id}
            onClick={() => setSelectedPlace(place)}
          >
            <img src={place.img} alt={place.name} />

            <div className="destination-overlay">
              <h3>{place.name}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* POPUP */}
      {selectedPlace && (
        <div
          className="popup-overlay"
          onClick={() => setSelectedPlace(null)}
        >
          <div
            className="popup-box"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedPlace.img} alt={selectedPlace.name} />

            <h2>{selectedPlace.name}</h2>

            <p>
              {selectedPlace.name} is one of the most beautiful destinations in Pakistan.
              It offers amazing scenery, rich culture, and unforgettable travel experiences.
            </p>

            <button onClick={() => setSelectedPlace(null)}>
              Close
            </button>
          </div>
        </div>
      )}

    </section>
  );
};

export default Destination;