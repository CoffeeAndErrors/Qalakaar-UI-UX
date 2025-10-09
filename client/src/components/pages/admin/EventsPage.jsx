import React, { useState, useEffect } from 'react';
import axios from 'axios';
import moment from 'moment';
import Sidebar from "../../../common/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import { GiArmoredBoomerang } from "react-icons/gi";

const getEventStatus = (eventTime, durationMinutes) => {
  const now = moment();
  const eventStart = moment(eventTime);
  const eventEnd = moment(eventTime).add(durationMinutes, 'minutes');

  if (now.isBetween(eventStart, eventEnd)) return 'Ongoing';
  if (now.isAfter(eventEnd)) return 'Completed';
  return 'Upcoming';
};

const EventsTable = ({ events, handleDelete, getEventStatus}) => {
  const navigate = useNavigate();
  const [columnFilters, setColumnFilters] = useState({
    eventName: '',
    clientName: '',
    venueName: '',
    artistName: ''
  });

  const getStatusClass = (status) => {
    switch (status) {
      case 'Upcoming': return 'bg-blue-100 text-blue-800';
      case 'Ongoing': return 'bg-green-100 text-green-800';
      case 'Completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredEvents = events.filter(e => {
    const client = e.host?.firstName || e.host?.email || '';
    const artist = e.artists?.[0]?.firstName || e.artists?.[0]?.email || '';
    const venue = e.venue?.name || '';

    return (
      (!columnFilters.eventName || e.name.toLowerCase().includes(columnFilters.eventName.toLowerCase())) &&
      (!columnFilters.clientName || client.toLowerCase().includes(columnFilters.clientName.toLowerCase())) &&
      (!columnFilters.venueName || venue.toLowerCase().includes(columnFilters.venueName.toLowerCase())) &&
      (!columnFilters.artistName || artist.toLowerCase().includes(columnFilters.artistName.toLowerCase()))
    );
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Actions</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
              Event Name
              <input type="text" className="mt-1 w-full px-1 py-0.5 border border-gray-300 rounded text-sm"
                value={columnFilters.eventName}
                onChange={e => setColumnFilters({ ...columnFilters, eventName: e.target.value })}
              />
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
              Client
              <input type="text" className="mt-1 w-full px-1 py-0.5 border border-gray-300 rounded text-sm"
                value={columnFilters.clientName}
                onChange={e => setColumnFilters({ ...columnFilters, clientName: e.target.value })}
              />
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
              Venue
              <input type="text" className="mt-1 w-full px-1 py-0.5 border border-gray-300 rounded text-sm"
                value={columnFilters.venueName}
                onChange={e => setColumnFilters({ ...columnFilters, venueName: e.target.value })}
              />
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">
              Artist
              <input type="text" className="mt-1 w-full px-1 py-0.5 border border-gray-300 rounded text-sm"
                value={columnFilters.artistName}
                onChange={e => setColumnFilters({ ...columnFilters, artistName: e.target.value })}
              />
            </th>
            <th className="px-4 py-3 text-left text-sm font-medium text-black uppercase tracking-wider">Status</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-black uppercase tracking-wider">Date & Time</th>

          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {filteredEvents.length > 0 ? (
            filteredEvents.map(e => {
              const client = e.host ? (e.host.firstName || e.host.email) : 'N/A';
              const artist = e.artists.length > 0 ? (e.artists[0].firstName || e.artists[0].email) : 'No Artist';
              const status = getEventStatus(e.time, e.duration);

              return (
                <tr key={e.id} className="hover:bg-gray-50">
                  <td className="px-4 py-6 flex space-x-4">
                    <GiArmoredBoomerang onClick={() => navigate(`/events/${e.id}`)} className="cursor-pointer size-6" />
                    <FaTrash onClick={() => handleDelete(e.id)} className="cursor-pointer size-6" />
                  </td>
                  <td className="px-4 py-4 text-sm">{e.name}</td>
                  <td className="px-4 py-4 text-sm">{client}</td>
                  <td className="px-4 py-4 text-sm">{e.venue?.name || 'N/A'}</td>
                  <td className="px-4 py-4 text-sm">{artist}</td>
                  <td className="px-4 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusClass(status)}`}>
                      {status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm">{moment(e.time).format('MMM DD, HH:mm')}</td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan={7} className="text-center py-10 text-black">Nothing matched</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${import.meta.env.VITE_HTTP_BACKEND}/api/events`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEvents(response.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch events. Check API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

 
  const handleDelete = async(eventId)=>{
    if(window.confirm('Delete this event')){
      try{
        const token = localStorage.getItem("token");
        await axios.delete( `${import.meta.env.VITE_HTTP_BACKEND}/api/events/delete/${eventId}`,{
          headers: { Authorization: `Bearer ${token}` }
        })
        fetchEvents();
      }catch(e){
        console.error("Error deleting events",e);
      }
    }
  }
  return (
    <div className="relative flex min-h-screen overflow-visible bg-[#E5383B]">
      <Sidebar />
      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-5xl p-6 relative z-10 overflow-visible">
        <h1 className="text-4xl font-extrabold mb-6 text-black">Events</h1>
          {loading && <p className="text-center text-black py-5">Loading...</p>}
          {error && <p className="text-center text-black py-5">{error}</p>}
          {!loading && !error && <EventsTable events={events} handleDelete={handleDelete} getEventStatus={getEventStatus} />}
        </div>
      </div>
    </div>
  );
}
