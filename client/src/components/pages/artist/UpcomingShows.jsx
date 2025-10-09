import React, { useState } from "react";
import { useEventData } from "../../../hooks/useEventData.js";
import Sidebar from "../../../common/Sidebar.jsx";
import { useNavigate } from "react-router-dom";

const EventCard = ({ event, onDetailsClick, onCheckIn }) => {
  let day = "";
  let month = "";

  if (event.time) {
    const eventDate = new Date(event.time);
    if (!isNaN(eventDate)) {
      day = eventDate.getUTCDate();
      month = eventDate
        .toLocaleString("default", { month: "short", timeZone: "UTC" })
        .toUpperCase();
    }
  }

  const handleCheckInClick = () => {
    const now = new Date();
    const eventTime = new Date(event.time);
    const hoursDifference = (eventTime - now) / (1000 * 60 * 60);

    if (hoursDifference > 24) {
      alert("Check-in is allowed only within 24 hours before the event.");
      return;
    }

    onCheckIn(event);
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-lg shadow-lg p-4 hover:shadow-2xl transition-shadow relative z-10">
      <div className="flex items-start gap-4">
        {/* Date Badge */}
        <div className="text-center shrink-0">
          <div className="bg-red-600 text-white rounded-md px-2 py-1 text-xs font-bold">
            {month}
          </div>
          <div className="text-xl font-bold mt-1 text-gray-800">{day}</div>
        </div>

        {/* Event Info */}
        <div className="flex-grow">
          <h3 className="text-lg font-semibold mb-1 text-gray-900">{event.name}</h3>
          <p className="text-gray-600 mb-2 text-sm">
            Venue: {event.venue?.name ? `${event.venue.name}${event.venue.city ? `, ${event.venue.city}` : ""}` : "null"}
          </p>
          <p className="text-gray-600 mb-2 text-sm">
            Date: {event.time ? new Date(event.time).toLocaleString() : "null"}
          </p>
          <div className="flex gap-2 mb-3">
            <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-0.5 rounded-full">
              Duration: {event.duration ?? "null"} min
            </span>
            <span className="bg-gray-200 text-gray-800 text-xs font-medium px-2 py-0.5 rounded-full">
              Strength: {event.strength ?? "null"}
            </span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onDetailsClick(event)}
              className="bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 text-xs sm:text-sm"
            >
              Details
            </button>
            <button
              onClick={handleCheckInClick}
              className="bg-red-600 text-white px-3 py-1.5 rounded-lg hover:bg-red-700 text-xs sm:text-sm"
            >
              CheckIn
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function UpcomingShows() {
  const { events, loading } = useEventData();
  const [detailsEvent, setDetailsEvent] = useState(null);
  const navigate = useNavigate();

  const handleCheckIn = (event) => {
    navigate("/checkin", { state: { event } });
  };

  return (
    <div className="relative flex min-h-screen overflow-visible bg-[#E5383B]">
      <Sidebar />

      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-5xl p-6 relative z-10 overflow-visible">
          <header className="text-center my-8">
            <h1 className="text-3xl font-extrabold text-gray-800">Upcoming Shows</h1>
          </header>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#E5383B] border-t-transparent"></div>
            </div>
          ) : (
            <div className="space-y-6">
              {events.length ? (
                events.map((e) => (
                  <EventCard
                    key={e.id}
                    event={e}
                    onDetailsClick={setDetailsEvent}
                    onCheckIn={handleCheckIn}
                  />
                ))
              ) : (
                <p className="text-gray-800 text-center font-medium">No upcoming events.</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Event Details Modal */}
      {detailsEvent && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl p-6 max-w-lg w-full">
            <h2 className="text-2xl font-bold mb-3">{detailsEvent.name}</h2>
            <p>
              {detailsEvent.venue?.name}{" "}
              {detailsEvent.venue?.city ? `, ${detailsEvent.venue.city}` : ""}
            </p>
            <p>Date: {new Date(detailsEvent.time).toLocaleString()}</p>
            <p>Duration: {detailsEvent.duration} min</p>
            <p>Strength: {detailsEvent.strength ?? "N/A"}</p>
            <button
              onClick={() => setDetailsEvent(null)}
              className="bg-red-600 text-white px-4 py-2 rounded-lg mt-3 hover:bg-red-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
