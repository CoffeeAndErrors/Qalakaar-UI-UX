import React, { useState, useEffect } from 'react';
import moment from 'moment'; 
import axios from 'axios';
import Sidebar from "../../../common/Sidebar";
import { useParams } from "react-router-dom";
import FeedbackModal from "../Feedback";
import { FaTrash } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import {StarFilled,StarOutline} from "../Feedback.jsx"
const getEventStatus = (eventTime, durationMinutes) => {
  const now = moment();
  const eventStart = moment(eventTime);
  const eventEnd = moment(eventTime).add(durationMinutes, 'minutes');

  if (now.isBetween(eventStart, eventEnd)) return 'Ongoing';
  if (now.isAfter(eventEnd)) return 'Completed';
  return 'Upcoming';
};
const getStatusClass = (status) => {
  switch (status) {
    case 'Upcoming': return 'bg-blue-100 text-blue-800';
    case 'Ongoing': return 'bg-green-100 text-green-800';
    case 'Completed': return 'bg-gray-100 text-gray-800';
    case 'Performed': return 'bg-green-100 text-green-800';
    case 'Resolved': return 'bg-green-100 text-green-800';
    case 'Open': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const EventDetailPage = () => {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [editingFeedback, setEditingFeedback] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      const token = localStorage.getItem("token");
      try {
        const response = await axios.get(`${import.meta.env.VITE_HTTP_BACKEND}/api/events/${eventId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEvent(response.data);
      } catch (err) {
        setError('Failed to load event details.');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  const handleDelete = async (id) => {
    if(window.confirm("Delete this feedback")){
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`${import.meta.env.VITE_HTTP_BACKEND}/api/issues/delete/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setEvent(prev => ({
          ...prev,
          feedback: prev.feedback.filter(item => item.id !== id)
        }));
        alert("Feedback deleted successfully!");
      } catch (error) {
        console.error("Error deleting feedback:", error.response?.data || error.message);
        alert("Failed to delete feedback.");
      }

    }
  };

  if (loading) return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 flex items-center justify-center">
        <p className="text-xl text-gray-700">Loading event details...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 flex items-center justify-center">
        <p className="text-xl text-red-600">Error: {error}</p>
      </div>
    </div>
  );

  if (!event) return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 flex items-center justify-center">
        <p className="text-xl text-gray-700">Event not found.</p>
      </div>
    </div>
  );

  const eventCalculatedStatus = getEventStatus(event.time, event.duration);

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      <Sidebar />
      <div className="flex-1 p-6">
        {/* Event Header */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.name}</h1>
          <p className="text-gray-600 text-sm mb-4">
            <span className={`px-2 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(eventCalculatedStatus)} mr-2`}>
              {eventCalculatedStatus}
            </span>
            {moment(event.time).format('MMMM DD, YYYY | hh:mm A')} - {moment(event.time).add(event.duration, 'minutes').format('hh:mm A')}
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors shadow-sm">
              <span className="mr-2">✏️</span> Edit Event
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <span className="mr-2 text-gray-500">🏢</span> Venue Details
            </h2>
            <p className="text-gray-700 font-medium">{event.venue.name}</p>
            <p className="text-gray-500 text-sm">{event.venue.address}</p>
            <p className="text-gray-500 text-sm">Capacity: {event.venue.capacity} people</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                <span className="mr-2 text-gray-500">🧑‍💻</span> Coordinator Details
              </h2>
              <p className="text-gray-700 font-medium">{event.coordinators[0].firstName || event.coordinators[0].email}</p>
              <p className="text-gray-500 text-sm">Contact: {event.coordinators[0].email}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <span className="mr-2 text-gray-500">👤</span> Client Details
            </h2>
            <p className="text-gray-700 font-medium">{event.host.firstName || event.host.email}</p>
            <p className="text-gray-500 text-sm">Contact: {event.host.email}</p>
          </div>
        </div>{/* Feedback Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-900">Feedback</h2>
            <button className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors shadow-sm"
              onClick={() => setIsFormOpen(true)}
            >
              + Feedback
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ratings</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reported By</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date/Time</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {event.feedback && event.feedback.length > 0 ? (
                  event.feedback.map(fb => (
                    <tr key={fb.id ?? fb.tempId}>
                      <td className="px-6 py-4 whitespace-nowrap flex space-x-4 ">
                        <MdEdit size="24" onClick={() => {
                          setEditingFeedback(fb);
                          setIsFormOpen(true);}}
                        />
                        <FaTrash size="24" onClick={() => handleDelete(fb.id)} className=""/>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{fb.review}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex" title={`${fb.stars} / 5`}>
                        {[1, 2, 3, 4, 5].map(i => 
                          i <= fb.stars ? <StarFilled key={i} className="w-5 h-5 text-yellow-500"/> 
                          : <StarOutline key={i} className="w-5 h-5 text-gray-400"/>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{fb.userId}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{moment(fb.dateTime).format('MMM DD, YYYY HH:mm')}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-center text-sm text-gray-500">No feedback reported.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {isFormOpen && (
        <FeedbackModal
          eventName={event.name}
          feedbackData={editingFeedback}
          onClose={() => {
            setIsFormOpen(false);
            setEditingFeedback(null);
          }}
          onFeedbackSubmit={async (feedbackPayload) => {
            if (feedbackPayload.id) {
              try {
                const token = localStorage.getItem("token");
                const headers = { Authorization: `Bearer ${token}` };
                const response = await axios.put(
                  `${import.meta.env.VITE_HTTP_BACKEND}/api/issues/edit/${feedbackPayload.id}`,
                  feedbackPayload,
                  { headers }
                );

                const updatedFeedbackFromBackend = response.data.updatedFeedback;
                setEvent(prev => ({
                  ...prev,
                  feedback: prev.feedback.map(f => f.id === updatedFeedbackFromBackend.id ? updatedFeedbackFromBackend : f)
                }));
                setStatusMessage({ text: "Feedback updated successfully!", type: "success" });
              } catch (error) {
                console.error("Error editing feedback:", error.response?.data || error.message);
                setStatusMessage({ text: "Failed to update feedback.", type: "error" });
              }
            } else {
              // Submit new feedback
              try {
                const token = localStorage.getItem("token");
                const headers = { Authorization: `Bearer ${token}` };
                const response = await axios.post(
                  `${import.meta.env.VITE_HTTP_BACKEND}/api/issues/submit-feedback`,
                  feedbackPayload,
                  { headers }
                );

                const feedbackFromBackend = response.data.feedback;
                setEvent(prev => ({
                  ...prev,
                  feedback: [feedbackFromBackend, ...(prev.feedback || [])],
                }));
                setStatusMessage({ text: "Feedback submitted successfully!", type: "success" });
              } catch (error) {
                console.error("Error submitting feedback:", error.response?.data || error.message);
                setStatusMessage({ text: "Failed to submit feedback.", type: "error" });
              }
            }

            setIsFormOpen(false);
            setEditingFeedback(null);
          }}
        />
      )}
    </div>
  );
};

export default EventDetailPage;
