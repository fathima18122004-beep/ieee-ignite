import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2>About IEEE Ignite</h2>

        <p>
          IEEE Ignite is a technical event organized by the IEEE Student Branch
          to inspire students through innovation, technology, and collaboration.
        </p>

        <div className="about-cards">
          <div className="card">
            <h3>🌍 IEEE</h3>
            <p>
              IEEE is the world's largest technical professional organization
              dedicated to advancing technology for humanity.
            </p>
          </div>

          <div className="card">
            <h3>🎓 Student Branch</h3>
            <p>
              The IEEE Student Branch helps students improve their technical,
              professional, and leadership skills through various activities.
            </p>
          </div>

          <div className="card">
            <h3>🚀 IEEE Ignite</h3>
            <p>
              Ignite brings together workshops, coding competitions, networking,
              and innovation challenges to help students grow.
            </p>
          </div>
        </div>

        <div className="about-links">
          <a href="https://www.ieee.org" target="_blank" rel="noreferrer">
            IEEE Website
          </a>

          <a href="https://www.instagram.com/ieeeorg" target="_blank" rel="noreferrer">
            Instagram
          </a>

          <a href="https://www.linkedin.com/company/ieee/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;