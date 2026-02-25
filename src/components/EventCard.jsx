import React from "react";

function EventCard({ event, isRegistered, onRegister }) {
  return (
    <div className="card">
      <div>
        <h3>{event.title}</h3>
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Location:</strong> {event.location}</p>
      </div>

      <button
        className={isRegistered ? "btn registered" : "btn register"}
        onClick={() => onRegister(event.id)}
      >
        {isRegistered ? "Registered" : "Register"}
      </button>
    </div>
  );
}

export default EventCard;