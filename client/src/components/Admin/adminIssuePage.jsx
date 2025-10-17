import React, { useState, useEffect } from "react";
import Sidebar from "../../common/Sidebar";
import { useIssueData } from "../../hooks/useIssueData";
import {jwtDecode} from "jwt-decode"; // <- default import

const AdminsIssuePage = () => {
  const [userId, setUserId] = useState(null);
  const { issues, loading, fetchIssues, updateIssue, deleteIssue } = useIssueData(userId);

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
      setUserId(null);
    }
  }, []);

  const [editingIssue, setEditingIssue] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({});
  const [activeTab, setActiveTab] = useState("ADMIN"); // Tabs for filtering

  const handleEdit = (issue) => {
    setEditingIssue(issue);
    setFormData({
      title: issue.title,
      description: issue.description,
      priority: issue.priority,
      eventId: issue.eventId || "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this issue?")) {
      try {
        await deleteIssue(id);
        fetchIssues();
      } catch (err) {
        console.error("Error deleting issue:", err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingIssue) {
      try {
        await updateIssue({ ...formData, id: editingIssue.id });
        setShowModal(false);
        setEditingIssue(null);
        fetchIssues();
      } catch (err) {
        console.error("Error updating issue:", err);
      }
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const filteredIssues = issues.filter((i) => i.priority === activeTab);

  return (
    <div className="relative flex min-h-screen overflow-visible bg-[#E5383B]">
      <Sidebar />
      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-5xl p-6 relative z-10 overflow-visible">
          <div className="max-w-6xl mx-auto">
            {/* Header with icon */}
            <h1 className="flex items-center gap-2 text-2xl font-bold text-black mb-4">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E5383B]/10 text-[#E5383B]"
                aria-hidden="true"
              >
                {/* Ticket/issue icon */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 7a2 2 0 0 1 2-2h4.586a2 2 0 0 1 1.414.586l.414.414H18a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1 2 2 0 1 0 0 4 1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-5.586l-.414.414A2 2 0 0 1 10.586 21H6a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1 2 2 0 1 0 0-4 1 1 0 0 1-1-1V7zm6 1.5a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5h-4zm0 4a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3z"/>
                </svg>
              </span>
              Issues Dashboard
            </h1>

            {/* Tabs */}
            <div className="flex justify-center space-x-4 mb-4">
              {["ADMIN", "COORDINATOR"].map((role) => (
                <button
                  key={role}
                  onClick={() => setActiveTab(role)}
                  className={`px-4 py-1 rounded-md text-sm font-medium transition ${
                    activeTab === role
                      ? "bg-red-600 text-white shadow"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {role === "ADMIN" ? "Admin Issues" : "Coordinator Issues"}
                </button>
              ))}
            </div>

            {/* Table */}
            {loading ? (
              <div className="flex justify-center items-center h-48">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-black" />
              </div>
            ) : filteredIssues.length === 0 ? (
              <div className="text-center text-black">
                <p>No {activeTab.toLowerCase()} issues found.</p>
                <p className="text-xs">User ID: {userId || "Not logged in"}</p>
              </div>
            ) : (
              <div className="overflow-x-auto border rounded-md">
                <table className="min-w-full text-sm table-auto">
                  <thead className="bg-gray-100 text-xs uppercase">
                    <tr>
                      <th className="px-3 py-2 border text-left align-middle w-36">Actions</th>
                      <th className="px-3 py-2 border text-left align-middle">Title</th>
                      <th className="px-3 py-2 border text-left align-middle">Description</th>
                      <th className="px-3 py-2 border text-left align-middle">Priority</th>
                      <th className="px-3 py-2 border text-left align-middle">Event ID</th>
                      <th className="px-3 py-2 border text-left align-middle">Recipient</th>
                      <th className="px-3 py-2 border text-left align-middle">Issue ID</th>
                    </tr>
                  </thead>

                  <tbody className="bg-white">
                    {filteredIssues.map((issue) => (
                      <tr key={issue.id} className="hover:bg-gray-50 align-middle">
                        <td className="px-3 py-2 border align-middle whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEdit(issue)}
                              className="inline-flex items-center justify-center h-8 px-3 rounded bg-red-600 text-white text-xs"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(issue.id)}
                              className="inline-flex items-center justify-center h-8 px-3 rounded bg-red-700 text-white text-xs"
                            >
                              Delete
                            </button>
                          </div>
                        </td>

                        <td className="px-3 py-2 border align-middle">{issue.title}</td>

                        <td className="px-3 py-2 border align-middle max-w-xs">
                          <div className="text-sm text-black line-clamp-3">
                            {issue.description}
                          </div>
                        </td>

                        <td className="px-3 py-2 border align-middle">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-medium ${
                              issue.priority === "ADMIN"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {issue.priority}
                          </span>
                        </td>

                        <td className="px-3 py-2 border align-middle">{issue.eventId || "N/A"}</td>
                        <td className="px-3 py-2 border align-middle">{issue.recipient}</td>
                        <td className="px-3 py-2 border align-middle">{issue.id}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Edit Modal */}
            {showModal && (
              <div
                className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
                onClick={() => setShowModal(false)}
              >
                <div
                  className="bg-white p-5 rounded-lg shadow-lg max-w-md w-full mx-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <h2 className="text-lg font-bold text-black mb-3">Edit Issue</h2>
                  <form onSubmit={handleSubmit} className="space-y-3 text-sm">
                    <div>
                      <label className="block text-black mb-1">Title</label>
                      <input
                        type="text"
                        name="title"
                        value={formData.title || ""}
                        onChange={handleChange}
                        className="w-full p-2 border border-black rounded-md focus:ring-black"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-black mb-1">Description</label>
                      <textarea
                        name="description"
                        value={formData.description || ""}
                        onChange={handleChange}
                        rows={3}
                        className="w-full p-2 border border-black rounded-md focus:ring-black"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-black mb-1">Priority</label>
                      <select
                        name="priority"
                        value={formData.priority || ""}
                        onChange={handleChange}
                        className="w-full p-2 border border-black rounded-md focus:ring-black"
                        required
                      >
                        <option value="">Select Priority</option>
                        <option value="ADMIN">ADMIN</option>
                        <option value="COORDINATOR">COORDINATOR</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-black mb-1">Event ID (optional)</label>
                      <input
                        type="text"
                        name="eventId"
                        value={formData.eventId || ""}
                        onChange={handleChange}
                        className="w-full p-2 border border-black rounded-md focus:ring-black"
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <button
                        type="submit"
                        className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-md text-sm"
                      >
                        Update
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowModal(false)}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminsIssuePage;
