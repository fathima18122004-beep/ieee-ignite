import "../styles/Events.css";
import events from "../data/events";
import EventCard from "./EventCard";

function Events() {
  return (
    <section className="events" id="events">

      <h2>Our Events</h2>

      <p>
        Explore exciting technical, professional, and interactive events.
      </p>

      <div className="events-grid">

        {events.map((event) => (
          <EventCard
            key={event.id}
            event={event}
          />
        ))}

      </div>

    </section>
  );
}

export default Events;