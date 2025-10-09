import React, { useState, useEffect, useRef } from "react";
import Sidebar from "../../../common/Sidebar";

// ✅ Import animated bg
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const ClientUpcomingShows = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState(null);
  const [showForm, setShowForm] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    time: "",
    duration: "",
    strength: "",
    venue: {
      name: "",
      address: "",
      capacity: "",
      latitude: null,
      longitude: null,
    },
    artistIds: [],
    coordinatorIds: [],
  });

  // Decode JWT token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserId(decoded.userId);
      } catch (err) {
        console.error("Error decoding token:", err);
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("venue.")) {
      const field = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        venue: { ...prev.venue, [field]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${import.meta.env.VITE_HTTP_BACKEND}/api/events`,
        {
          ...formData,
          hostId: Number(userId),
          duration: Number(formData.duration),
          strength: Number(formData.strength),
          venue: {
            name: formData.venue.name,
            address: formData.venue.address,
            capacity: Number(formData.venue.capacity),
            latitude: formData.venue.latitude
              ? Number(formData.venue.latitude)
              : null,
            longitude: formData.venue.longitude
              ? Number(formData.venue.longitude)
              : null,
          },
          artistIds: formData.artistIds.filter(Boolean).map((id) => Number(id)),
          coordinatorIds: formData.coordinatorIds
            .filter(Boolean)
            .map((id) => Number(id)),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Form submitted successfully");
    } catch (err) {
      console.error("Error submitting event:", err);
      if (err.response?.status === 401) {
        alert("Unauthorized. Please log in again.");
      } else {
        alert(err.response?.data?.message || "Something went wrong");
      }
    }
  };

  // Google Places Autocomplete
  const inputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const [result, setResult] = useState("");
  const apiKey = "AIzaSyA9n1rY4bX2kV5c3F6G7H8I9J0K1L2M3N4"; // Replace with your actual API key

  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.onload = () => {
      if (inputRef.current) {
        autocompleteRef.current = new window.google.maps.places.Autocomplete(
          inputRef.current,
          { types: ["geocode"] }
        );

        autocompleteRef.current.addListener("place_changed", () => {
          const place = autocompleteRef.current.getPlace();

          if (place.geometry) {
            const lat = place.geometry.location.lat();
            const lng = place.geometry.location.lng();
            setFormData((prev) => ({
              ...prev,
              venue: {
                ...prev.venue,
                address: place.formatted_address || place.name,
                latitude: lat,
                longitude: lng,
              },
            }));
            setResult(`Lat: ${lat}, Lng: ${lng}`);
          }
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    // ✅ Red background with AnimatedBackground
    <div className="relative flex min-h-screen overflow-visible bg-[#d72d18]">
      <Sidebar />

      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-3xl p-6 relative z-10 overflow-visible">
          <header className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-gray-800">
              Upcoming Shows
            </h1>
          </header>



          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 bg-gray-50/90 p-6 rounded-lg shadow-inner overflow-visible"
            >
              <div className="grid grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Event name"
                  className="border border-gray-300 rounded-md p-3 text-base w-full font-sans"
                  value={formData.name}
                  onChange={handleChange}
                />

                <input
                  type="datetime-local"
                  name="time"
                  className="border border-gray-300 rounded-md p-2 text-sm w-full"
                  value={formData.time}
                  onChange={handleChange}
                />

                <input
                  type="number"
                  name="duration"
                  placeholder="Duration (min)"
                  className="border border-gray-300 rounded-md p-2 text-sm w-full"
                  value={formData.duration}
                  onChange={handleChange}
                />

                <input
                  type="number"
                  name="strength"
                  placeholder="Expected strength"
                  className="border border-gray-300 rounded-md p-2 text-sm w-full"
                  value={formData.strength}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="venue.name"
                  placeholder="Venue name"
                  className="border border-gray-300 rounded-md p-2 text-sm w-full"
                  value={formData.venue.name}
                  onChange={handleChange}
                />

                <input
                  type="number"
                  name="venue.capacity"
                  placeholder="Venue capacity"
                  className="border border-gray-300 rounded-md p-2 text-sm w-full"
                  value={formData.venue.capacity}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  ref={inputRef}
                  name="venue.address"
                  placeholder="Venue address"
                  className="border border-gray-300 rounded-md p-3 text-base w-full font-sans relative z-50"
                  value={formData.venue.address}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      venue: { ...prev.venue, address: e.target.value },
                    }))
                  }
                />

                <input
                  type="text"
                  name="artistIds"
                  placeholder="Artist IDs (comma separated)"
                  className="border border-gray-300 rounded-md p-2 text-sm w-full"
                  value={formData.artistIds}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      artistIds: e.target.value.split(",").map((id) => id.trim()),
                    }))
                  }
                />

                <input
                  type="text"
                  name="coordinatorIds"
                  placeholder="Coordinator IDs (comma separated)"
                  className="border border-gray-300 rounded-md p-2 text-sm w-full"
                  value={formData.coordinatorIds}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      coordinatorIds: e.target.value
                        .split(",")
                        .map((id) => id.trim()),
                    }))
                  }
                />
              </div>

              <p className="text-sm text-gray-600">{result}</p>

              <div className="flex justify-center pt-4 gap-3">
                <button
                  type="submit"
                  className="bg-[#d72d18] hover:bg-red-700 text-white px-6 py-2 rounded-md text-sm font-medium"
                >
                  Submit
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-md text-sm font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientUpcomingShows;

