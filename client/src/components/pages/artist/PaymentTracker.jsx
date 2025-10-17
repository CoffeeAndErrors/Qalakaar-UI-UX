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

  // Helper to render segmented gradient status bar (bigger)
  const SegmentedStatus = ({ step }) => {
    // 0: not started, 1: init, 2: processing, 3: completion
    const segments = 72; // more segments for smoother large bar
    const activeUntil = Math.floor((Math.max(step, 0) / 3) * segments);

    return (
      <div className="w-full">
        <div className="relative h-4 md:h-5 w-full overflow-hidden rounded-md bg-gray-100 ring-1 ring-gray-200">
          <div
            className="absolute inset-0 grid"
            style={{ gridTemplateColumns: `repeat(${segments}, 1fr)` }}
          >
            {Array.from({ length: segments }).map((_, i) => {
              const t = i / (segments - 1); // 0..1
              // interpolate: red(229,56,59) -> yellow(252,211,77) -> green(34,197,94)
              const r =
                t < 0.5
                  ? Math.round(229 + (252 - 229) * (t / 0.5))
                  : Math.round(252 + (34 - 252) * ((t - 0.5) / 0.5));
              const g =
                t < 0.5
                  ? Math.round(56 + (211 - 56) * (t / 0.5))
                  : Math.round(211 + (197 - 211) * ((t - 0.5) / 0.5));
              const b =
                t < 0.5
                  ? Math.round(59 + (77 - 59) * (t / 0.5))
                  : Math.round(77 + (94 - 77) * ((t - 0.5) / 0.5));

              const isActive = i < activeUntil;
              return (
                <span
                  key={i}
                  className="block h-full border-r last:border-r-0"
                  style={{
                    borderColor: "rgba(255,255,255,0.6)",
                    backgroundColor: isActive ? `rgb(${r}, ${g}, ${b})` : "transparent",
                  }}
                />
              );
            })}
          </div>
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-gray-500">
          <span>Pending</span>
          <span>In progress</span>
          <span>Completed</span>
        </div>
      </div>
    );
  };

  return (
    <div className="relative min-h-screen bg-[#E5383B]">
      {/* Subtle depth overlay for premium feel */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white_0,transparent_25%),radial-gradient(circle_at_80%_30%,white_0,transparent_20%)]" />
      </div>

      <div className="relative z-10 flex">
        <Sidebar />

        <main className="flex-1 grid place-items-center px-4 sm:px-6 lg:px-10 py-6 sm:py-10">
          {/* Wide centered card */}
          <section className="w-full max-w-6xl rounded-2xl bg-white shadow-xl ring-1 ring-black/5 overflow-hidden">
            {/* Card header */}
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-6 sm:px-10 py-4 sm:py-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E5383B]/10 text-[#E5383B]">
                  <FaCog />
                </span>
                <h1 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-black">
                  Payment Tracker
                </h1>
              </div>
            </div>

            {/* Card body: details list */}
            <div className="px-6 sm:px-10 py-6 sm:py-8">
              <div className="mx-auto max-w-5xl space-y-6">
                {/* Transaction Hash */}
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-sm font-semibold text-black">Transaction Hash</p>
                  <p className="mt-1 text-sm text-gray-800 whitespace-pre-line">
                    {times.init}
                  </p>
                </div>

                {/* Timestamp */}
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-sm font-semibold text-black">Timestamp</p>
                  <p className="mt-1 text-sm text-gray-800">
                    {currentStep >= 1 ? times.init.replace("\n", " ") : "—"}
                  </p>
                </div>

                {/* Status */}
                <div className="border-b border-gray-100 pb-4">
                  <p className="text-sm font-semibold text-black">Status</p>
                  <div className="mt-3">
                    <SegmentedStatus step={currentStep} />
                  </div>
                </div>

                {/* From / To */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0 md:pr-6">
                    <p className="text-sm font-semibold text-black">From</p>
                    <p className="mt-1 text-sm text-gray-800 truncate">
                      Sender address or ID
                    </p>
                  </div>
                  <div className="pb-0 md:pl-6">
                    <p className="text-sm font-semibold text-black">To</p>
                    <p className="mt-1 text-sm text-gray-800 truncate">
                      Recipient address or ID
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card footer */}
            <div className="border-t border-gray-100 px-6 sm:px-10 py-4">
              <p className="text-center text-xs text-gray-500">
                Stages auto-update when the scheduled time is reached.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default PaymentTracker;
