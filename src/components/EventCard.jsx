import "../styles/EventCard.css";

function EventCard({ event }) {
  const handleRegister = () => {
    alert(
      `Thank you for choosing "${event.title}"!\n\nRegistration will open soon.`
    );
  };

  return (
    <div className="event-card">

      <img src={event.image} alt={event.title} />

      <div className="event-content">

        <span className={`category ${event.category.toLowerCase()}`}>
          {event.category}
        </span>

        <h3>{event.title}</h3>

        <p>{event.description}</p>

        <button
          className="register-btn"
          onClick={handleRegister}
        >
          Register Now →
        </button>

      </div>

    </div>
  );
}

export default EventCard;