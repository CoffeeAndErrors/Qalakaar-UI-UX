import React, { useState, useEffect } from "react";
import Sidebar from "../../common/Sidebar";
import { useIssueData } from "../../hooks/useIssueData";
import { jwtDecode } from "jwt-decode";

const AllissuePage = () => {
  const [userId, setUserId] = useState(null);
  const { issues, loading } = useIssueData(userId);

  // Decode JWT to get userId
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserId(decoded.userId);
      } catch (err) {
        console.error("Error decoding token:", err);
      }
    } else {
      // No token, set userId to null and stop loading
      setUserId(null);
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#E5383B]">
      {/* Subtle premium texture */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white_0,transparent_25%),radial-gradient(circle_at_80%_30%,white_0,transparent_20%)]" />
      </div>

      <div className="relative z-10 flex">
        <Sidebar />

        {/* Center the content card */}
        <main className="flex-1 grid place-items-center px-4 sm:px-6 lg:px-8 py-6">
          <section className="w-full max-w-6xl rounded-2xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">
            {/* Header with icon */}
            <div className="border-b border-gray-100 px-5 sm:px-8 py-4">
              <h1 className="flex items-center gap-2 text-lg sm:text-xl font-semibold tracking-tight text-black">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E5383B]/10 text-[#E5383B]" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />
                  </svg>
                </span>
                All Issues
              </h1>
            </div>

            {/* Body */}
            <div className="px-5 sm:px-8 py-6">
              {loading ? (
                <div className="flex justify-center items-center h-56">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
                </div>
              ) : issues.length === 0 ? (
                <div className="rounded-xl border border-gray-100 bg-white p-6 text-center shadow-md">
                  <p className="text-sm text-gray-700 mb-1">No issues found.</p>
                  <p className="text-xs text-gray-600">
                    User ID: {userId || "Not logged in"}
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {issues.map((issue) => (
                    <div
                      key={issue.id}
                      className="group rounded-xl border border-gray-200 bg-white p-5 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <h3 className="text-base sm:text-lg font-semibold tracking-tight text-black mb-1.5">
                        {issue.title}
                      </h3>
                      <p className="text-sm text-gray-700 mb-3 line-clamp-3">
                        {issue.description}
                      </p>

                      <div className="space-y-1.5 text-sm">
                        <p className="text-gray-800">
                          <span className="font-medium">Priority:</span>{" "}
                          <span
                            className={[
                              "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ring-1",
                              issue.priority === "ADMIN"
                                ? "bg-red-50 text-red-700 ring-red-100"
                                : "bg-yellow-50 text-yellow-700 ring-yellow-100",
                            ].join(" ")}
                          >
                            {issue.priority}
                          </span>
                        </p>
                        <p className="text-gray-800">
                          <span className="font-medium">Event ID:</span> {issue.eventId}
                        </p>
                        <p className="text-gray-800">
                          <span className="font-medium">Recipient:</span> {issue.recipient}
                        </p>
                        <p className="text-gray-800">
                          <span className="font-medium">Issue ID:</span> {issue.id}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 px-5 sm:px-8 py-3">
              <p className="text-center text-xs text-gray-500">
                Issues load based on the authenticated account.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AllissuePage;

