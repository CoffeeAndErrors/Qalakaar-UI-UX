import React, { useState, useEffect } from "react";
import Sidebar from "../../../common/Sidebar";
import {
  FaRegCalendarCheck, FaMapMarkerAlt, FaMicrophoneAlt, FaEye,
  FaArrowRight, FaArrowLeft, FaInfoCircle
} from "react-icons/fa";

const CheckIn = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [countdown, setCountdown] = useState(4009);

  const getCountdownParts = (seconds) => {
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return [d, h, m, s].map((x) => String(x).padStart(2, "0"));
  };

  useEffect(() => {
    if (countdown > 0 && currentStep === 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [countdown, currentStep]);

  const steps = [
    { label: "Countdown", icon: <FaRegCalendarCheck size={20} /> },
    { label: "Check-In", icon: <FaMapMarkerAlt size={20} /> },
    { label: "Performance", icon: <FaMicrophoneAlt size={20} /> },
    { label: "Finished", icon: <FaEye size={20} /> },
  ];

  const [d, h, m, s] = getCountdownParts(countdown);
  const canContinue = currentStep < steps.length - 1;
  const canBack = currentStep > 0;
  const flowLineGradient =
    "linear-gradient(90deg, #E5383B 0%, #E5383B 33%, #FFD600 66%, #22C55E 100%)";

  return (
    <div className="relative min-h-screen bg-[#E5383B] flex">
      <Sidebar />
      <main className="flex-1 flex justify-center items-start py-14 px-2 sm:px-6">
        <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 px-0 lg:px-10 py-0 lg:py-6 flex flex-col">
          {/* Title and Subtitle */}
          <div className="flex items-center gap-4 border-b border-gray-100 py-5 px-7 md:px-10">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E5383B]/10 text-[#E5383B]">
              <FaRegCalendarCheck size={26} />
            </span>
            <div>
              <h1 className="font-extrabold text-2xl md:text-2xl text-black leading-snug">Check-In Process</h1>
              <div className="text-gray-400 text-sm mt-1">Stay ready and on time for your performance.</div>
            </div>
          </div>

          {/* Progress Steps Bar with flow line */}
          <div className="relative w-full mt-6 pb-4 px-0 md:px-10 flex flex-col items-center">
            <div className="relative w-full flex justify-between items-center" style={{ minHeight: "63px" }}>
              {/* Flow line under circles */}
              <div className="absolute left-[8%] right-[8%] top-1/2 h-1 z-0"
                style={{
                  transform: "translateY(-50%)",
                  background: flowLineGradient,
                  borderRadius: "0.375rem"
                }} />
              {steps.map((step, i) => (
                <div key={step.label} className="relative z-10 flex flex-col items-center w-1/5 min-w-[60px]">
                  <div
                    className={[
                      "flex items-center justify-center rounded-full border-4 shadow",
                      i < currentStep
                        ? "bg-[#E5383B] border-[#E5383B] text-white shadow-lg"
                        : i === currentStep
                        ? "bg-white text-[#E5383B] border-[#E5383B] shadow-lg"
                        : "bg-gray-100 border-gray-100 text-gray-300",
                    ].join(" ")}
                    style={{ width: "2.9rem", height: "2.9rem" }}
                  >
                    {step.icon}
                  </div>
                  <span className={`text-xs font-semibold mt-1 text-center ${i === currentStep ? "text-[#E5383B]" : "text-gray-400"}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Smaller Countdown Timer Card */}
          <div className="w-full bg-[#FAFBFC] mt-8 flex flex-col items-center rounded-xl py-4 md:py-5">
            <div className="text-gray-500 font-semibold text-sm mb-4 tracking-wide">TIME REMAINING</div>
            <div className="flex gap-2 md:gap-4">
              {[
                { val: d, label: "Days" },
                { val: h, label: "Hours" },
                { val: m, label: "Minutes" },
                { val: s, label: "Seconds" },
              ].map((block, idx, arr) => (
                <React.Fragment key={block.label}>
                  <div className="flex flex-col items-center bg-white rounded-xl px-4 py-2 shadow text-center min-w-[53px]">
                    <span className="text-[#E5383B] text-2xl md:text-3xl font-extrabold leading-none tracking-wide">{block.val}</span>
                    <span className="text-gray-500 mt-1 font-medium text-xs md:text-sm">{block.label}</span>
                  </div>
                  {idx < arr.length - 1 && (
                    <span className="text-2xl text-gray-300 mx-1 select-none flex items-center">:</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Navigation + Info */}
          <div className="flex flex-col gap-4 items-stretch w-full mt-9 mb-2 px-4 md:px-10">
            <div className="flex justify-between gap-8 mb-2">
              <button
                className="flex items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-400 text-lg font-semibold px-8 py-3 shadow hover:bg-gray-100 transition disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={!canBack}
                onClick={() => setCurrentStep((s) => (s > 0 ? s - 1 : 0))}
              >
                <FaArrowLeft className="mr-2" /> Back
              </button>
              <button
                className="flex items-center justify-center rounded-xl bg-[#E5383B] text-white text-lg font-semibold px-10 py-3 shadow hover:bg-[#d72d18] transition disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={!canContinue}
                onClick={() => setCurrentStep((s) => (s < steps.length - 1 ? s + 1 : s))}
              >
                Continue <FaArrowRight className="ml-2" />
              </button>
            </div>
            <div className="w-full rounded-xl bg-[#F5F7FA] flex items-center px-5 py-4 text-gray-600 text-base shadow-sm border border-gray-100">
              <FaInfoCircle className="mr-3 text-2xl text-gray-400" />
              <span>Make sure location permissions are enabled for a smooth check-in experience.</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CheckIn;





