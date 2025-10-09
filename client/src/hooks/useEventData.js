// client/src/hooks/useEventData.js
import { useState, useEffect } from 'react';
import axios from 'axios';

export function useEventData() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const BASE_URL = import.meta.env.VITE_HTTP_BACKEND || 'http://localhost:8000';

  // Fetch upcoming events
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${BASE_URL}/api/events/upcoming`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEvents(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return { events, loading, fetchEvents };
}
