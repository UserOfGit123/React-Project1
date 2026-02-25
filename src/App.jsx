import React, { useEffect, useState } from "react";
import EventCard from "./components/EventCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        const mappedEvents = data.slice(0, 15).map((post) => ({
          id: post.id,
          title: post.title,
          date: "March " + ((post.id % 28) + 1) + ", 2026",
          location: "City " + ((post.id % 5) + 1),
        }));

        setEvents(mappedEvents);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const handleRegister = (id) => {
    if (registeredEvents.includes(id)) {
      setRegisteredEvents(
        registeredEvents.filter((eventId) => eventId !== id)
      );
    } else {
      setRegisteredEvents([...registeredEvents, id]);
    }
  };

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="container">
      <h1>NGO Event Explorer</h1>

      <div className="top-section">
        <SearchBar
          searchText={searchText}
          setSearchText={setSearchText}
        />
        <h2>Registered Events: {registeredEvents.length}</h2>
      </div>

      {loading ? (
        <p>Loading events...</p>
      ) : filteredEvents.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <div className="card-grid">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              isRegistered={registeredEvents.includes(event.id)}
              onRegister={handleRegister}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;