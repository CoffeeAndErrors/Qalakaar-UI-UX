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
    <div className="relative flex min-h-screen overflow-visible bg-[#E5383B]">
      <Sidebar />
      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-5xl p-6 relative z-10 overflow-visible">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">User Profile</h1>
          </header>

          {/* Tabs */}
          <div className="flex justify-between items-center mb-4">
            <div className="flex justify-center space-x-4">
              {["ARTIST", "COORDINATOR", "CLIENT"].map(role => (
                <button
                  key={role}
                  onClick={() => {
                    setActiveTab(role);
                    setSelectedUser(null);
                  }}
                  className={`px-4 py-1 rounded-md text-sm font-medium transition ${
                    activeTab === role
                      ? "bg-red-600 text-white shadow"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
            <button
              onClick={() => navigate("/onboarding", { state: { fromAdmin: true } })}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              + Add New
            </button>
          </div>

          {/* Users Table */}
          <section className="mb-10 overflow-x-auto text-sm">
            <table className="min-w-full border border-gray-300 text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-3 py-2 border">Actions</th> {/* left-most */}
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
                        className="hover:bg-gray-50 cursor-pointer"
                        onClick={() => setSelectedUser(user)}
                      >
                        <td className="px-2 py-2 border space-x-1">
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
                            className="text-red-600 hover:text-red-700"
                          >
                            <FaEdit size={16} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteUser(user);
                            }}
                            className="text-red-600 hover:text-red-700"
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
            <section className="mb-10 overflow-x-auto text-sm">
              <h2 className="text-xl font-semibold mb-2">
                Onboarding Forms of {selectedUser.firstName} {selectedUser.lastName}
              </h2>
              {userOnboardings.length > 0 ? (
                <table className="min-w-full border border-gray-300 text-sm">
                  <thead className="bg-gray-100">
                    <tr>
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
                    {userOnboardings.map(form => (
                      <tr key={form.id} className="hover:bg-gray-50">
                        <td className="px-3 py-2 border">{form.name}</td>
                        <td className="px-3 py-2 border">{form.email}</td>
                        <td className="px-3 py-2 border">{form.phone}</td>
                        <td className="px-3 py-2 border">{form.location}</td>
                        <td className="px-3 py-2 border">{form.genre}</td>
                        <td className="px-3 py-2 border">{form.profile}</td>
                        <td className="px-3 py-2 border">{form.skills}</td>
                        <td className="px-3 py-2 border">
                          {form.portfolio ? (
                            <a href={form.portfolio} target="_blank" rel="noreferrer" className="text-red-600 underline">View</a>
                          ) : "N/A"}
                        </td>
                        <td className="px-3 py-2 border">
                          <span className={`font-semibold ${form.status === "PENDING" ? "text-yellow-500" : "text-green-600"}`}>
                            {form.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-center text-gray-500">No onboarding forms submitted by this user.</p>
              )}
              <div className="mt-3">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="px-3 py-1 bg-gray-400 text-white rounded text-xs hover:bg-gray-500"
                >
                  Close
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
