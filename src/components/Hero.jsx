import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-badge">IEEE Student Branch Presents</p>

        <h1>IEEE IGNITE 2026</h1>

        <h2>Sparking Innovation, Learning & Collaboration</h2>

        <p className="hero-text">
          Join IEEE Student Branch LBSITW for an exciting technical event
          featuring workshops, coding challenges, networking sessions,
          innovation activities, and career development opportunities.
        </p>

        <div className="hero-info">
          <span>📅 20 July 2026</span>
          <span>📍 LBSITW Auditorium</span>
        </div>

        <a href="#events">
          <button className="hero-btn">
            Register Now
          </button>
        </a>

      </div>
    </section>
  );
}

export default Hero;