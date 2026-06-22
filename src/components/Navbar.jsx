import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span>⚡</span>
        <h2>IEEE Ignite</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#events">Events</a></li>
        <li><a href="#schedule">Schedule</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;