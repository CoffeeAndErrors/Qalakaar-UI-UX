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
    <div className="relative flex min-h-screen overflow-visible bg-[#E5383B]">
      <Sidebar />

      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-5xl p-6 relative z-10 overflow-visible">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-black mb-6">All Issues</h1>

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
              </div>
            ) : issues.length === 0 ? (
              <div className="text-center text-black">
                <p>No issues found.</p>
                <p>User ID: {userId || 'Not logged in'}</p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {issues.map((issue) => (
                  <div
                    key={issue.id}
                    className="bg-white p-4 rounded-lg shadow-md border border-black hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-lg font-semibold text-black mb-2">
                      {issue.title}
                    </h3>
                    <p className="text-black mb-3">{issue.description}</p>
                    <div className="text-sm text-black space-y-1">
                      <p>
                        <span className="font-medium">Priority:</span>{" "}
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            issue.priority === "ADMIN"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {issue.priority}
                        </span>
                      </p>
                      <p>
                        <span className="font-medium">Event ID:</span> {issue.eventId}
                      </p>
                      <p>
                        <span className="font-medium">Recipient:</span> {issue.recipient}
                      </p>
                      <p>
                        <span className="font-medium">Issue ID:</span> {issue.id}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllissuePage;