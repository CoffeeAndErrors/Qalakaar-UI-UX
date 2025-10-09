import React from "react";

export default function AnimatedBackground() {
  return (
    <>
      {/* Minimal keyframes for floating notes */}
      <style>
        {`
          @keyframes float {
            0%   { transform: translateY(0) rotate(0deg);   opacity: 0.2; }
            50%  { transform: translateY(-40vh) rotate(8deg); opacity: 0.35; }
            100% { transform: translateY(-80vh) rotate(-8deg); opacity: 0.2; }
          }
        `}
      </style>

      <div className="music-bg fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        {Array.from({ length: 15 }).map((_, i) => (
          <span
            key={i}
            className="note absolute text-red-500/10 text-2xl select-none"
            style={{
              left: `${Math.random() * 100}vw`,
              bottom: `-${Math.random() * 20 + 10}vh`,
              animation: `float ${Math.random() * 10 + 15}s linear ${Math.random() * 5}s infinite`,
            }}
          >
            {["♫", "♪", "♬"][Math.floor(Math.random() * 3)]}
          </span>
        ))}
      </div>
    </>
  );
}
