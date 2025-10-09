import React, { useEffect, useState } from "react";
import Sidebar from "../../../common/Sidebar";
import { FaClock, FaCog, FaCheckCircle } from "react-icons/fa";

const PaymentTracker = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [times, setTimes] = useState({
    init: "17 September 2025\n12:00 AM",
    processing: "Remaining...",
    completion: "Remaining...",
  });

  const eventDate = new Date("September 17, 2025 00:00:00");

  const updateTracker = (step) => {
    if (step === 1) {
      setTimes((prev) => ({
        ...prev,
        init: new Date().toLocaleString(),
      }));
    }

    if (step === 2) {
      setTimeout(() => {
        setTimes((prev) => ({
          ...prev,
          processing: new Date().toLocaleString(),
        }));
      }, 1000);
    }

    if (step === 3) {
      setTimeout(() => {
        setTimes((prev) => ({
          ...prev,
          completion: new Date().toLocaleString(),
        }));
      }, 1000);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      if (now >= eventDate && currentStep === 0) {
        setCurrentStep(1);
        updateTracker(1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [currentStep]);

  useEffect(() => {
    if (currentStep > 1) updateTracker(currentStep);
  }, [currentStep]);

  const icons = [<FaClock />, <FaCog />, <FaCheckCircle />];

  return (
    <div className="relative flex min-h-screen overflow-visible bg-[#E5383B]">
      <Sidebar />

      <div className="flex-grow flex items-center justify-center px-6 py-10 relative z-10">
        <div className="bg-white/95 shadow-xl rounded-xl border border-gray-200 w-full max-w-6xl p-8 relative z-10 overflow-visible">
          <header className="text-center my-8">
            <h1 className="text-3xl font-extrabold text-gray-800 font-sans">Payment Tracker</h1>
          </header>

          {/* Horizontal Tracker */}
          <div className="flex items-center justify-center w-full max-w-4xl mx-auto">
            {["Initialization", "Processing", "Completion"].map((step, index) => (
              <React.Fragment key={step}>
                <div className="flex flex-col items-center relative">
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center text-white shadow-lg ${
                      index <= currentStep ? "bg-[#E5383B]" : "bg-gray-500"
                    }`}
                  >
                    {icons[index]}
                  </div>
                  <span
                    className={`mt-2 text-sm font-semibold ${
                      index === currentStep
                        ? "text-[#E5383B]"
                        : "text-gray-700"
                    }`}
                  >
                    {step}
                  </span>
                  <span
                    className={`mt-1 text-xs ${
                      index <= currentStep ? "text-gray-800" : "text-gray-400 italic"
                    }`}
                  >
                    {index === 0 ? times.init : index === 1 ? times.processing : times.completion}
                  </span>
                </div>
                {index < 2 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 mt-6 ${
                      index < currentStep ? "bg-[#E5383B]" : "bg-gray-400"
                    }`}
                  ></div>
                )}
              </React.Fragment>
            ))}
          </div>


        </div>
      </div>
    </div>
  );
};

export default PaymentTracker;
