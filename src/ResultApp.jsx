import { useEffect, useState } from "react";
import coupleVideo from "./assets/couple.mp4";

const ResultApp = () => {
  const [roses, setRoses] = useState([]);

  useEffect(() => {
    setRoses(
      Array.from({ length: 20 }).map(() => ({
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 3 + Math.random() * 3,
      }))
    );
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-200 via-red-200 to-pink-300 flex items-center justify-center">
      
      {/* 🌹 Falling Roses */}
      <div className="absolute inset-0 pointer-events-none">
        {roses.map((rose, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              top: "-40px",
              left: `${rose.left}%`,
              fontSize: "28px",
              animation: `fall ${rose.duration}s linear ${rose.delay}s infinite`,
            }}
          >
            🌹
          </span>
        ))}
      </div>

      {/* 💖 Card */}
      <div className="relative z-10 bg-white/90 p-6 rounded-3xl shadow-2xl text-center max-w-md">
        <h1 className="text-2xl font-bold text-red-500 mb-2">
          💖 You made the right choice!
        </h1>
        <p className="text-pink-600 mb-4">You are officially my Valentine 🌹</p>

        <video src={coupleVideo} autoPlay loop muted className="rounded-xl w-full mb-4" />

        <p className="text-sm sm:text-base text-pink-500 italic leading-relaxed">
          🌸 “From this moment till forever 💕,<br />
          my heart beats only for you 💫 —<br />
          every smile, every dream, every love story…<br />
          begins and ends with us 💖✨🌹
        </p>
      </div>

      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default ResultApp;