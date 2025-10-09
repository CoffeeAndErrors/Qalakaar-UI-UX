import React, { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";

export const CloseIcon = ({ className = "w-6 h-6 text-gray-500" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const StarOutline = ({ className = "w-6 h-6 text-gray-400" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const StarFilled = ({ className = "w-6 h-6 text-yellow-500" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const StarRating = ({ label, value, onChange }) => {
  const maxStars = 5;
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
      <div className="text-gray-700 font-medium w-1/3 text-sm sm:text-base">{label}:</div>
      <div className="flex gap-1 sm:gap-2 justify-end w-2/3">
        {[...Array(maxStars)].map((_, index) => {
          const ratingValue = index + 1;
          const isSelected = ratingValue <= value;
          const Icon = isSelected ? StarFilled : StarOutline;
          const iconClasses = isSelected
            ? "w-6 h-6 text-yellow-500 transition duration-150 transform hover:scale-110"
            : "w-6 h-6 text-gray-400 transition duration-150 transform hover:scale-110 hover:text-yellow-400";
          return (
            <button
              key={index}
              onClick={() => onChange(ratingValue)}
              aria-label={`Give ${ratingValue} stars for ${label}`}
              className="p-1 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-full"
              type="button"
            >
              <Icon className={iconClasses} />
            </button>
          );
        })}
      </div>
    </div>
  );
};

const FeedbackModal = ({ eventName, onClose, onFeedbackSubmit, feedbackData }) => {
  const { eventId } = useParams();
  const [ratings, setRatings] = useState({ management: 0, performance: 0, content: 0 });
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (feedbackData) {
      setComment(feedbackData.review || "");
      const stars = Math.round(feedbackData.stars) || 0;
      setRatings({ management: stars, performance: stars, content: stars });
    }
  }, [feedbackData]);

  const handleRatingChange = (category, value) => {
    setRatings(prev => ({ ...prev, [category]: value }));
  };

  const handleCancel = () => {
    setRatings({ management: 0, performance: 0, content: 0 });
    setComment('');
    setMessage("Feedback form reset.");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (Object.values(ratings).some(r => r === 0)) {
      setMessage("Please ensure all sections are rated before submitting.");
      return;
    }

    if (comment.trim() === '' && comment.length > 0) {
      setMessage("Comment cannot contain only spaces.");
      return;
    }
    if (!eventId) {
      setMessage("Invalid event ID.");
      return;
    }

    setMessage("Submitting your feedback...");
    setSubmitting(true);

    try {
      const averageRating = (ratings.management + ratings.performance + ratings.content) / 3;

      const feedbackPayload = {
        id: feedbackData?.id,
        review: comment,
        stars: averageRating,
        eventId: Number(eventId),
        dateTime: new Date().toISOString(),
      };

      await onFeedbackSubmit(feedbackPayload);

      setMessage("Thank you! Your feedback was submitted successfully.");
      setTimeout(() => onClose(), 1000);
    } catch (error) {
      console.error("Feedback submission error:", error.response?.data || error.message);
      setMessage("Something went wrong. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-300">
      <div className="w-full max-w-lg bg-white p-6 sm:p-8 rounded-xl shadow-2xl border border-gray-200 relative transform transition-all duration-300 scale-100 opacity-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-900 transition duration-150 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-400"
          aria-label="Close feedback form"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        <h1 className="text-xl sm:text-2xl font-extrabold text-gray-800 mb-6 pb-3 border-b-4 border-red-500 pr-10">
          {feedbackData ? "✏️ Edit Feedback" : "📝 New Feedback"}:{" "}
          <span className="text-red-600">{eventName}</span>
        </h1>

        <div className="space-y-3 mb-6">
          <StarRating label="Management" value={ratings.management} onChange={val => handleRatingChange('management', val)} />
          <StarRating label="Performance" value={ratings.performance} onChange={val => handleRatingChange('performance', val)} />
          <StarRating label="Content Quality" value={ratings.content} onChange={val => handleRatingChange('content', val)} />
        </div>

        {message && (
          <div className={`p-3 mb-4 text-sm rounded-lg ${message.includes("successfully") ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`} role="alert">
            {message}
          </div>
        )}

        <div className="mb-4">
          <label htmlFor="comment" className="block text-gray-700 font-bold mb-1 text-lg">Detailed Comments:</label>
          <textarea
            id="comment"
            rows="3"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition duration-150 text-sm resize-none"
            placeholder="Share your thoughts..."
            value={comment}
            onChange={e => setComment(e.target.value)}
          />
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 mt-auto">
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full sm:w-1/2 px-3 py-2 bg-red-600 text-white text-sm font-medium rounded-md shadow hover:bg-blue-700 transition duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Submit Feedback
          </button>

          <button
            onClick={handleCancel}
            className="w-full sm:w-1/2 px-3 py-2 bg-white text-gray-700 text-sm font-medium border border-gray-300 rounded-md shadow hover:bg-gray-50 transition duration-150 focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            Reset Form
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackModal;
