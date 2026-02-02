import { useState, useRef } from "react";

const ValentineApp = ({ onYes }) => {
  const yesRef = useRef(null);
  const noRef = useRef(null);

  const [pos, setPos] = useState(null);

  const runAway = () => {
    const yesBtn = yesRef.current.getBoundingClientRect();
    const noBtn = noRef.current.getBoundingClientRect();

    const maxTop = window.innerHeight - noBtn.height - 20;
    const maxLeft = window.innerWidth - noBtn.width - 20;

    let top, left, overlap;

    do {
      top = Math.random() * maxTop;
      left = Math.random() * maxLeft;

      overlap =
        left + noBtn.width > yesBtn.left &&
        left < yesBtn.right &&
        top + noBtn.height > yesBtn.top &&
        top < yesBtn.bottom;
    } while (overlap);

    setPos({ top, left });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-red-200 to-pink-300 px-4">
      <div className="relative w-full max-w-sm sm:max-w-md bg-white rounded-3xl shadow-2xl p-6 sm:p-8 text-center">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-pink-600 mb-4">
          💖 Will you be my Valentine? 💖
        </h1>

        <p className="text-sm sm:text-base text-gray-500 mb-6">
          I am asking from my heart... please choose carefully ☺️
        </p>

        <div className="flex justify-center gap-6 mb-6">
          {/* Yes */}
          <button
            ref={yesRef}
            onClick={onYes}
            className="px-8 py-2 bg-pink-500 text-white rounded-full font-semibold hover:scale-105 hover:bg-pink-600 transition-all z-10"
          >
            Yes 💞
          </button>

          {/* No */}
          <button
            ref={noRef}
            onMouseEnter={runAway}
            onClick={runAway}
            style={
              pos
                ? {
                    position: "fixed",
                    top: pos.top,
                    left: pos.left,
                    zIndex: 50,
                  }
                : {}
            }
            className="px-6 py-2 bg-gray-500 text-white rounded-full font-semibold transition-all"
          >
            No 😣
          </button>
        </div>
      </div>
    </div>
  );
};

export default ValentineApp;