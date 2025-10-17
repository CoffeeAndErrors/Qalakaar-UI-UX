import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../../common/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaEdit } from "react-icons/fa";

const Loader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
  </div>
);

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [onboardings, setOnboardings] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("ARTIST");
  const navigate = useNavigate();

  // Fetch users and onboardings
  const fetchUsersAndOnboardings = () => {
    setLoading(true);
    const fetchUsers = axios.get("http://localhost:8000/api/user", { withCredentials: true });
    const fetchOnboardings = axios.get("http://localhost:8000/api/onboarding/showonboarding", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });

    Promise.all([fetchUsers, fetchOnboardings])
      .then(([userRes, onboardingRes]) => {
        setUsers(userRes.data);
        setOnboardings(onboardingRes.data);
      })
      .catch(err => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsersAndOnboardings();
  }, []);

  const handleDeleteUser = (user) => {
    if (!window.confirm(`Are you sure you want to delete ${user.firstName}?`)) return;
    axios.delete(`http://localhost:8000/api/user/${user.id}`, { withCredentials: true })
      .then(() => setUsers(prev => prev.filter(u => u.id !== user.id)))
      .catch(err => console.error("Delete user error:", err));
  };

  if (loading) return <Loader />;

  const filteredUsers = users.filter(user => user.role === activeTab);
  const userOnboardings = selectedUser ? onboardings.filter(form => form.userId === selectedUser.id) : [];

  return (
    <div className="relative min-h-screen bg-[#E5383B]">
      {/* Premium subtle radial texture */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white_0,transparent_25%),radial-gradient(circle_at_80%_30%,white_0,transparent_20%)]" />
      </div>

      <div className="relative z-10 flex">
        <Sidebar />

        {/* Center the card both vertically and horizontally */}
        <main className="flex-1 grid place-items-center px-4 sm:px-6 lg:px-8 py-6">
          <section className="w-full max-w-6xl rounded-2xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">
            {/* Header with icon */}
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 sm:px-8 py-4">
              <h1 className="flex items-center gap-2 text-lg sm:text-xl font-semibold tracking-tight text-black">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E5383B]/10 text-[#E5383B]"
                  aria-hidden="true"
                >
                  {/* Users/people icon (inline SVG) */}
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 11a4 4 0 1 0-3.999-4A4 4 0 0 0 16 11Zm-8 0a4 4 0 1 0-4-4 4.005 4.005 0 0 0 4 4Zm0 2c-3.314 0-6 2.239-6 5v1a1 1 0 0 0 1 1h10.05a6.5 6.5 0 0 1-.7-2H4v-.999C4 15.79 5.79 14 8 14c.99 0 1.905.36 2.617.96a6.52 6.52 0 0 1 1.666-1.27A6.96 6.96 0 0 0 8 13Zm8 1a5 5 0 1 0 5 5 5.006 5.006 0 0 0-5-5Zm0 2a1 1 0 0 1 1 1v1h1a1 1 0 0 1 0 2h-1v1a1 1 0 0 1-2 0v-1h-1a1 1 0 0 1 0-2h1v-1a1 1 0 0 1 1-1Z" />
                  </svg>
                </span>
                User Management
              </h1>
              <button
                onClick={() => navigate("/onboarding", { state: { fromAdmin: true } })}
                className="inline-flex items-center justify-center rounded-md bg-[#E5383B] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#d72d18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5383B] focus-visible:ring-offset-2 active:translate-y-0"
              >
                + Add New
              </button>
            </div>

            {/* Body */}
            <div className="px-5 sm:px-8 py-5">
              {/* Tabs */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {["ARTIST", "COORDINATOR", "CLIENT"].map(role => (
                    <button
                      key={role}
                      onClick={() => {
                        setActiveTab(role);
                        setSelectedUser(null);
                      }}
                      className={[
                        "px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 shadow-sm ring-1",
                        activeTab === role
                          ? "bg-[#E5383B] text-white ring-[#E5383B]/30 hover:-translate-y-0.5"
                          : "bg-gray-100 text-gray-800 ring-gray-200 hover:bg-gray-200",
                      ].join(" ")}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Users Table */}
              <section className="mb-6 overflow-x-auto text-sm">
                <table className="min-w-full border border-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr className="text-left">
                      <th className="px-3 py-2 border">Actions</th>
                      <th className="px-3 py-2 border">Name</th>
                      <th className="px-3 py-2 border">Email</th>
                      <th className="px-3 py-2 border">Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map(user => {
                        const onboarding = onboardings.find(f => f.userId === user.id);
                        return (
                          <tr
                            key={user.id}
                            className="hover:bg-gray-50 cursor-pointer transition-colors"
                            onClick={() => setSelectedUser(user)}
                          >
                            <td className="px-2 py-2 border space-x-2">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate("/onboarding", {
                                    state: {
                                      user,
                                      onboarding,
                                      fromAdmin: true
                                    }
                                  });
                                }}
                                className="inline-flex items-center justify-center rounded-md px-2 py-1 text-[#E5383B] hover:bg-[#E5383B]/10 transition-colors"
                                aria-label="Edit"
                                title="Edit"
                              >
                                <FaEdit size={16} />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteUser(user);
                                }}
                                className="inline-flex items-center justify-center rounded-md px-2 py-1 text-[#E5383B] hover:bg-[#E5383B]/10 transition-colors"
                                aria-label="Delete"
                                title="Delete"
                              >
                                <FaTrash size={16} />
                              </button>
                            </td>
                            <td className="px-3 py-2 border">
                              {onboarding ? onboarding.name : `${user.firstName} ${user.lastName}`}
                            </td>
                            <td className="px-3 py-2 border">{user.email}</td>
                            <td className="px-3 py-2 border">{user.role}</td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center py-3 text-gray-500">
                          No {activeTab.toLowerCase()}s found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </section>

              {/* Onboarding Forms Table */}
              {selectedUser && (
                <section className="mb-4 overflow-x-auto text-sm">
                  <h2 className="text-base sm:text-lg font-semibold mb-3">
                    Onboarding Forms of {selectedUser.firstName} {selectedUser.lastName}
                  </h2>

                  {userOnboardings.length > 0 ? (
                    <table className="min-w-full border border-gray-200 text-sm">
                      <thead className="bg-gray-50">
                        <tr className="text-left">
                          <th className="px-3 py-2 border">Name</th>
                          <th className="px-3 py-2 border">Email</th>
                          <th className="px-3 py-2 border">Phone</th>
                          <th className="px-3 py-2 border">Location</th>
                          <th className="px-3 py-2 border">Genre</th>
                          <th className="px-3 py-2 border">profile</th>
                          <th className="px-3 py-2 border">Skills</th>
                          <th className="px-3 py-2 border">Portfolio</th>
                          <th className="px-3 py-2 border">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {userOnboardings.length > 0 ? (
                          userOnboardings.map(form => (
                            <tr key={form.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-3 py-2 border">{form.name}</td>
                              <td className="px-3 py-2 border">{form.email}</td>
                              <td className="px-3 py-2 border">{form.phone}</td>
                              <td className="px-3 py-2 border">{form.location}</td>
                              <td className="px-3 py-2 border">{form.genre}</td>
                              <td className="px-3 py-2 border">{form.profile}</td>
                              <td className="px-3 py-2 border">{form.skills}</td>
                              <td className="px-3 py-2 border">
                                {form.portfolio ? (
                                  <a
                                    href={form.portfolio}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-[#E5383B] underline hover:text-[#d72d18]"
                                  >
                                    View
                                  </a>
                                ) : "N/A"}
                              </td>
                              <td className="px-3 py-2 border">
                                <span
                                  className={[
                                    "font-semibold",
                                    form.status === "PENDING" ? "text-yellow-600" : "text-green-600",
                                  ].join(" ")}
                                >
                                  {form.status}
                                </span>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={9} className="text-center py-3 text-gray-500">
                              No onboarding forms submitted by this user.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  ) : (
                    <p className="text-center text-gray-500">
                      No onboarding forms submitted by this user.
                    </p>
                  )}

                  <div className="mt-3">
                    <button
                      onClick={() => setSelectedUser(null)}
                      className="inline-flex items-center justify-center rounded-md bg-gray-200 px-3 py-1.5 text-xs font-medium text-gray-800 transition-colors hover:bg-gray-300"
                    >
                      Close
                    </button>
                  </div>
                </section>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 px-5 sm:px-8 py-3">
              <p className="text-center text-xs text-gray-500">
                Manage users and onboarding details efficiently.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
