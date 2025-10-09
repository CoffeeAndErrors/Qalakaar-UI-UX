import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Sidebar from "../../../common/Sidebar";
import { FaClock, FaCheck, FaMicrophone, FaCheckCircle } from "react-icons/fa";

const CheckIn = () => {
  const location = useLocation();
  const event = location.state?.event;

  const icons = [<FaClock />, <FaCheck />, <FaMicrophone />, <FaCheckCircle />];

  const [currentStep, setCurrentStep] = useState(0);
  const [countdown, setCountdown] = useState(0);
  const [performance, setPerformance] = useState(10);

  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [accuracy, setAccuracy] = useState(null);
  const [locationLabel, setLocationLabel] = useState("");
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  // Countdown formatting
  const formatTime = (totalSeconds) => {
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  // Countdown for event start
  useEffect(() => {
    if (!event) return;
    const eventTime = new Date(event.time).getTime();
    const now = Date.now();
    const remainingSeconds = Math.max(Math.floor((eventTime - now) / 1000), 0);
    setCountdown(remainingSeconds);
  }, [event]);

  useEffect(() => {
    if (currentStep === 0 && countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [currentStep, countdown]);

  useEffect(() => {
    if (currentStep === 2 && performance > 0) {
      const timer = setInterval(() => setPerformance((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [currentStep, performance]);

  // Stepper navigation
  const handleContinue = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };
  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  // ✅ Handle location & check-in
  const handleLocation = async () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported by this browser.");
      return;
    }

    setIsLoadingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const acc = position.coords.accuracy;

          setLatitude(lat);
          setLongitude(lon);
          setAccuracy(acc);

          // Reverse geocoding for descriptive label
          try {
            const nomRes = await axios.get(
              "https://nominatim.openstreetmap.org/reverse",
              { params: { format: "jsonv2", lat, lon, addressdetails: 1 } }
            );
            const address = nomRes.data.address || {};
            const place =
              address.city ||
              address.town ||
              address.village ||
              address.hamlet ||
              address.county ||
              nomRes.data.display_name ||
              "";
            setLocationLabel(place);
          } catch {
            setLocationLabel("");
          }

          // Send check-in to backend
          try {
            const token = localStorage.getItem("token");
            const res = await axios.post(
              `${import.meta.env.VITE_HTTP_BACKEND}/api/checkin`,
              {
                eventId: event.id,
                latitude: lat,
                longitude: lon,
                location: locationLabel,
              },
              { headers: { Authorization: `Bearer ${token}` } }
            );

            alert(res.data.message || "Checked in successfully!");
          } catch (err) {
            console.error(err);
            alert(
              err.response?.data?.message ||
                "Failed to check in. Are you near the venue?"
            );
          }
        } finally {
          setIsLoadingLocation(false);
        }
      },
      (error) => {
        setIsLoadingLocation(false);
        alert("Failed to get location: " + error.message);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  const steps = [
    {
      label: "Countdown",
      content: (
        <div className="text-center text-xl font-bold">
          {formatTime(countdown)} remaining
        </div>
      ),
    },
    {
      label: "Check-In",
      content: (
        <div className="text-center space-y-4">
          <button
            onClick={handleLocation}
            className="bg-[#E5383B] text-white rounded-lg px-6 py-3 text-sm sm:text-base font-medium hover:bg-[#d72d18] transition-colors disabled:opacity-50 shadow-lg"
          >
            Get Location & Check In
          </button>

          {isLoadingLocation && (
            <p className="text-gray-700 mt-4">Fetching location...</p>
          )}
{/* 
          {!isLoadingLocation && locationLabel && (
            <p className="text-gray-700 mt-4">
              <span className="font-semibold">{locationLabel}</span>
            </p>
          )} */}

          {/* {!isLoadingLocation && latitude && longitude && (
            <p className="text-gray-700 mt-4">
              Latitude: {latitude}, Longitude: {longitude}
              {accuracy && <span> (accuracy: {Math.round(accuracy)} m)</span>}
            </p>
          )} */}
        </div>
      ),
    },
    {
      label: "Performance",
      content: (
        <div className="text-center text-xl font-bold">
          {formatTime(performance)} remaining
        </div>
      ),
    },
    { label: "Finished", content: <div className="text-center text-xl font-bold">Thank you!</div> },
  ];

  return (
    <div className="relative flex min-h-screen overflow-visible bg-[#E5383B]">
      <Sidebar />
      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-5xl p-6 relative z-10 overflow-visible">
          <div className="flex flex-col items-center">
            {/* Stepper */}
            <div className="flex items-center w-full max-w-3xl">
              {steps.map((step, index) => (
                <React.Fragment key={step.label}>
                  <div className="flex flex-col items-center relative">
                    <div
                      className={`h-12 w-12 rounded-full flex items-center justify-center text-white shadow-lg ${
                        index <= currentStep ? "bg-[#E5383B]" : "bg-gray-500"
                      }`}
                    >
                      {icons[index]}
                    </div>
                    <span
                      className={`mt-2 text-sm ${
                        index === currentStep
                          ? "text-[#E5383B] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-2 mt-5 ${
                        index < currentStep ? "bg-[#E5383B]" : "bg-gray-400"
                      }`}
                    ></div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Step Content */}
            <div className="mt-6 w-full max-w-3xl p-4 border rounded-lg shadow bg-white">
              {steps[currentStep].content}
            </div>

            {/* Navigation */}
            <div className="flex gap-4 mt-4">
              <button
                className="bg-[#E5383B] text-white rounded-lg px-6 py-3 text-sm sm:text-base font-medium hover:bg-[#d72d18] transition-colors disabled:opacity-50 shadow-lg"
                onClick={handleBack}
                disabled={currentStep === 0}
              >
                Back
              </button>
              <button
                className="bg-[#E5383B] text-white rounded-lg px-6 py-3 text-sm sm:text-base font-medium hover:bg-[#d72d18] transition-colors disabled:opacity-50 shadow-lg"
                onClick={handleContinue}
                disabled={currentStep === steps.length - 1}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckIn;
