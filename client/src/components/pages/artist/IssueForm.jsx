import React, { useState, useEffect } from "react";
import Sidebar from "../../../common/Sidebar";
import axios from "axios";
import * as jwt_decode from "jwt-decode"; //  fixed import for Vite

const IssueForm = () => {
  const [priority, setPriority] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventId, setEventId] = useState("");
  const [submittedIssues, setSubmittedIssues] = useState([]);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);

  // Decode JWT to get userId
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwt_decode.default(token);
        setUserId(decoded.userId);
      } catch (err) {
        console.error("Error decoding token:", err);
      }
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!priority || !title.trim() || !description.trim() || !eventId) {
      setError("Please fill in all fields before submitting.");
      return;
    }

    try {
      // Determine recipient based on priority
      const recipient =
        priority === "P1" ? "admin@qalakar.com" : "coordinator@qalakar.com";

      const issueData = {
        userId,
        eventId: Number(eventId),
        title,
        description,
        priority: priority === "P1" ? "ADMIN" : "COORDINATOR",
        recipient,
      };

      // Include JWT token in Authorization header
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${import.meta.env.VITE_HTTP_BACKEND}/api/issues`,
        issueData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Store locally for thank-you screen
      setSubmittedIssues((prev) => [...prev, response.data.issue]);

      // Reset form
      setPriority("");
      setTitle("");
      setDescription("");
      setEventId("");
      setError(null);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        setError("Unauthorized. Please log in again.");
      } else {
        setError(err.response?.data?.message || "Something went wrong while submitting.");
      }
    }
  };

  return (
    <div className="relative flex min-h-screen overflow-visible bg-[#E5383B]">
      <Sidebar />

      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-2xl p-8 relative z-10 overflow-visible">
          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-3 text-center w-full text-sm">
              {error}
            </div>
          )}

          {submittedIssues.length > 0 ? (
            <div className="p-4 rounded-lg w-full text-center text-black shadow-md">
              <div className="text-3xl mb-2">&#10004;</div>
              <h2 className="text-xl font-bold mb-2">Thank you!</h2>
              <p className="mb-1 text-sm">
                Your issue has been submitted successfully and sent to{" "}
                <strong>{submittedIssues[submittedIssues.length - 1].recipient}</strong>.
              </p>
              <p className="text-xs">
                Your issue ID is:{" "}
                <strong>{submittedIssues[submittedIssues.length - 1].id}</strong>
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-4 rounded-lg w-full text-black text-center shadow-md"
            >
              <h1 className="text-xl font-extrabold mb-4">Submit an Issue</h1>

              {/* Event ID */}
              <div className="mb-3 text-left">
                <label htmlFor="eventId" className="block mb-1 font-semibold text-black text-sm">
                  Event ID
                </label>
                <input
                  type="number"
                  id="eventId"
                  value={eventId}
                  onChange={(e) => setEventId(e.target.value)}
                  className="w-full py-1.5 px-2 border border-black rounded text-[#d72d18] text-sm focus:outline-none focus:ring-2 focus:ring-[#d72d18]"
                  placeholder="Enter Event ID"
                />
              </div>

              {/* Priority */}
              <div className="mb-3 text-left">
                <label htmlFor="priority" className="block mb-1 font-semibold text-black text-sm">
                  Priority
                </label>
                <select
                  id="priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full py-1.5 px-2 border border-black rounded text-[#d72d18] text-sm focus:outline-none focus:ring-2 focus:ring-[#d72d18]"
                >
                  <option value="" disabled>
                    Set Priority
                  </option>
                  <option value="P1">P1 - Admin (High)</option>
                  <option value="P2">P2 - Coordinator (Normal)</option>
                </select>
              </div>

              {/* Title */}
              <div className="mb-3 text-left">
                <label htmlFor="title" className="block mb-1 font-semibold text-black text-sm">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full py-1.5 px-2 border border-black rounded text-[#d72d18] text-sm focus:outline-none focus:ring-2 focus:ring-[#d72d18]"
                />
              </div>

              {/* Description */}
              <div className="mb-3 text-left">
                <label htmlFor="description" className="block mb-1 font-semibold text-black text-sm">
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full py-1.5 px-2 border border-black rounded text-[#d72d18] text-sm focus:outline-none focus:ring-2 focus:ring-[#d72d18]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#d72d18] text-white rounded font-semibold text-sm hover:bg-[#b32414] transition-colors"
              >
                Submit Issue
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default IssueForm;
