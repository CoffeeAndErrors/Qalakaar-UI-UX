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
    <div className="relative min-h-screen bg-[#E5383B]">
      {/* Premium subtle radial texture for depth */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white_0,transparent_25%),radial-gradient(circle_at_80%_30%,white_0,transparent_20%)]" />
      </div>

      <div className="relative z-10 flex">
        <Sidebar />

        <main className="flex-1">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Card container */}
            <section className="mx-auto max-w-2xl rounded-2xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">
              {/* Card header */}
              <div className="border-b border-gray-100 px-5 sm:px-8 py-4 sm:py-5">
                <div className="flex items-center justify-between gap-3">
                  <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-black">
                    Submit an Issue
                  </h1>
                  <span className="hidden sm:inline text-sm text-gray-500">
                    Help resolve problems faster
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="px-5 sm:px-8 py-6 sm:py-8">
                {error && (
                  <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm">
                    {error}
                  </div>
                )}

                {submittedIssues.length > 0 ? (
                  <div className="rounded-xl border border-gray-100 bg-white p-6 text-center text-black shadow-md">
                    <div className="mx-auto mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E5383B]/10 text-[#E5383B]">
                      <span className="text-2xl">&#10004;</span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-semibold tracking-tight mb-1">Thank you!</h2>
                    <p className="mb-1 text-sm text-gray-700">
                      Your issue has been submitted and sent to{" "}
                      <strong>{submittedIssues[submittedIssues.length - 1].recipient}</strong>.
                    </p>
                    <p className="text-xs text-gray-600">
                      Issue ID:{" "}
                      <strong>{submittedIssues[submittedIssues.length - 1].id}</strong>
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="rounded-xl border border-gray-100 bg-white p-5 sm:p-6 shadow-md text-black"
                  >
                    {/* Event ID */}
                    <div className="mb-4">
                      <label htmlFor="eventId" className="mb-1 block text-sm font-medium text-gray-800">
                        Event ID
                      </label>
                      <input
                        type="number"
                        id="eventId"
                        value={eventId}
                        onChange={(e) => setEventId(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition-all duration-200 focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/30"
                        placeholder="Enter Event ID"
                      />
                    </div>

                    {/* Priority */}
                    <div className="mb-4">
                      <label htmlFor="priority" className="mb-1 block text-sm font-medium text-gray-800">
                        Priority
                      </label>
                      <select
                        id="priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition-all duration-200 focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/30"
                      >
                        <option value="" disabled>
                          Set Priority
                        </option>
                        <option value="P1">P1 - Admin (High)</option>
                        <option value="P2">P2 - Coordinator (Normal)</option>
                      </select>
                    </div>

                    {/* Title */}
                    <div className="mb-4">
                      <label htmlFor="title" className="mb-1 block text-sm font-medium text-gray-800">
                        Title
                      </label>
                      <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition-all duration-200 focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/30"
                        placeholder="Brief title of the issue"
                      />
                    </div>

                    {/* Description */}
                    <div className="mb-5">
                      <label htmlFor="description" className="mb-1 block text-sm font-medium text-gray-800">
                        Description
                      </label>
                      <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 shadow-sm outline-none transition-all duration-200 focus:border-[#E5383B] focus:ring-2 focus:ring-[#E5383B]/30"
                        placeholder="Describe the issue with relevant details"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center rounded-lg bg-[#E5383B] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d72d18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5383B] focus-visible:ring-offset-2 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Submit Issue
                    </button>
                  </form>
                )}
              </div>

              {/* Card footer */}
              <div className="border-t border-gray-100 px-5 sm:px-8 py-4">
                <p className="text-center text-xs text-gray-500">
                  Ensure all fields are complete. High priority alerts notify admins instantly.
                </p>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default IssueForm;

