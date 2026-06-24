import "./../css/About.css";

export default function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        {/* LEFT TEXT */}
        <div className="about-left">
          <span className="about-tag">✦ Who We Are</span>

          <h2>About Beautiful Pakistan</h2>

          <p>
            Pakistan is a land of breathtaking landscapes, rich culture,
            and warm hospitality. From the mighty mountains of the north
            to peaceful valleys, every destination offers a unique experience.
          </p>

          <p>
            Explore nature, adventure, and heritage in one place with
            unforgettable journeys across the country.
          </p>

          <div className="about-highlights">
            <div className="highlight-item">
              <span className="dot"></span>
              Stunning northern landscapes
            </div>
            <div className="highlight-item">
              <span className="dot"></span>
              Rich cultural heritage
            </div>
            <div className="highlight-item">
              <span className="dot"></span>
              Trusted travel experiences
            </div>
          </div>

          <button className="about-btn">Explore More</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="about-right">
          <div className="about-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?q=80&w=600&auto=format&fit=crop"
              alt="Pakistan Mountains"
            />
            <div className="about-badge">
              <h3>10+</h3>
              <p>Years of Experience</p>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}