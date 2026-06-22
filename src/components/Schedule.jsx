import "../styles/Schedule.css";

function Schedule() {
  const schedule = [
    {
      time: "09:00 AM",
      title: "Registration & Welcome",
      description:
        "Participant registration, kit distribution, and welcome refreshments."
    },
    {
      time: "10:00 AM",
      title: "Opening Ceremony",
      description:
        "Inauguration of IEEE Ignite 2026 and keynote address."
    },
    {
      time: "11:00 AM - 01:00 PM",
      title: "Parallel Technical & Professional Sessions",
      description:
        "Choose any one event: Web Development Workshop, AI & Machine Learning, Coding Challenge, Resume Building, or LinkedIn Workshop."
    },
    {
      time: "01:00 PM - 02:00 PM",
      title: "Lunch Break",
      description:
        "Lunch, networking, and interaction with speakers and participants."
    },
    {
      time: "02:00 PM - 04:00 PM",
      title: "Parallel Interactive Sessions",
      description:
        "Choose any one event: Career Guidance, Tech Quiz, Innovation Pitch, or Problem Solving Challenge."
    },
    {
      time: "04:00 PM",
      title: "Prize Distribution & Closing Ceremony",
      description:
        "Announcement of winners, certificate distribution, and vote of thanks."
    }
  ];

  return (
    <section className="schedule" id="schedule">
      <h2>Event Schedule</h2>

      <div className="timeline">
        {schedule.map((item, index) => (
          <div className="timeline-item" key={index}>

            <div className="timeline-time">
              {item.time}
            </div>

            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Schedule;