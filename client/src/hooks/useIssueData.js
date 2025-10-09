// client/src/hooks/useIssueData.js
import { useState, useEffect } from "react";
import axios from "axios";

export function useIssueData(userId) {
const [issues, setIssues] = useState([]);
const [loading, setLoading] = useState(false);

const BASE_URL = import.meta.env.VITE_HTTP_BACKEND || "http://localhost:8000";

// Fetch all issues for a user
const fetchIssues = async () => {
setLoading(true);
console.log("Fetching issues for userId:", userId);
try {
const token = localStorage.getItem("token");
console.log("Token:", token ? "present" : "missing");
const res = await axios.get(`${BASE_URL}/api/issues/`, {
headers: { Authorization: `Bearer ${token}` },
});
console.log("Response data:", res.data);
setIssues(res.data);
} catch (err) {
if (err.response) {
console.error("Error response:", err.response.data);
} else if (err.request) {
console.error("No response received:", err.request);
} else {
console.error("Axios error:", err.message);
}
} finally {
setLoading(false);
}
};

// Add a new issue
const addIssue = async (issueData) => {
try {
const token = localStorage.getItem("token");
const res = await axios.post(`${BASE_URL}/api/issues`, issueData, {
headers: { Authorization: `Bearer ${token}` },
});
setIssues((prev) => [...prev, res.data.issue]); // assuming controller returns { issue }
} catch (err) {
console.error("Error adding issue:", err);
}
};

// Update an issue
const updateIssue = async (issueData) => {
try {
const token = localStorage.getItem("token");
const res = await axios.put(
`${BASE_URL}/api/issues/${issueData.id}`,
issueData,
{
headers: { Authorization: `Bearer ${token}` },
}
);
setIssues((prev) =>
prev.map((i) => (i.id === issueData.id ? res.data : i))
);
} catch (err) {
console.error("Error updating issue:", err);
}
};

// Delete an issue
const deleteIssue = async (id) => {
try {
const token = localStorage.getItem("token");
await axios.delete(`${BASE_URL}/api/issues/${id}`, {
headers: { Authorization: `Bearer ${token}` },
});
setIssues((prev) => prev.filter((i) => i.id !== id));
} catch (err) {
console.error("Error deleting issue:", err);
}
};

useEffect(() => {
if (userId) {
fetchIssues();
}
}, [userId]);

return {
issues,
loading,
fetchIssues,
addIssue,
updateIssue,
deleteIssue,
};
}