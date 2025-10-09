// client/src/components/pages/EventForm.jsx
import React, { useState, useEffect } from 'react';

export function EventForm({ event, onSave, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    venue: '',
    city: '',
    type: '',
    details: '',
    allAges: false,
  });

  useEffect(() => {
    if (event) {
      const formattedDate = event.date
        ? new Date(event.date).toISOString().split('T')[0]
        : '';
      setFormData({ ...event, date: formattedDate });
    }
  }, [event]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eventToSave = {
      ...formData,
      id: event?.id,
      date: new Date(formData.date).toISOString(),
    };
    onSave(eventToSave);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl p-6 sm:p-8 max-w-lg w-full">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800">
          {event ? 'Edit Event' : 'Add New Event'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Event Title"
            className="w-full p-2 text-sm border rounded-lg"
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full p-2 text-sm border rounded-lg"
              required
            />
            <input
              name="type"
              value={formData.type}
              onChange={handleChange}
              placeholder="Event Type"
              className="w-full p-2 text-sm border rounded-lg"
              required
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              name="venue"
              value={formData.venue}
              onChange={handleChange}
              placeholder="Venue"
              className="w-full p-2 text-sm border rounded-lg"
              required
            />
            <input
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="City"
              className="w-full p-2 text-sm border rounded-lg"
              required
            />
          </div>
          <textarea
            name="details"
            value={formData.details}
            onChange={handleChange}
            placeholder="Event Details"
            className="w-full p-2 text-sm border rounded-lg h-24"
          />
          <div className="flex items-center">
            <input
              id="allAges"
              name="allAges"
              type="checkbox"
              checked={formData.allAges}
              onChange={handleChange}
              className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
            />
            <label htmlFor="allAges" className="ml-2 block text-xs sm:text-sm text-gray-900">
              All Ages Event
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-200 text-gray-800 text-sm rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 sm:px-6 py-1.5 sm:py-2 bg-red-600 text-white text-sm font-semibold rounded-lg hover:bg-red-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
