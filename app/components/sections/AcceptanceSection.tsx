'use client';

import { useState, useRef } from 'react';

export default function AcceptanceSection() {
  const [yesClicked, setYesClicked] = useState(false);
  const [noHovered, setNoHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const noButton = noButtonRef.current;
    if (!noButton || !noHovered) return;

    const rect = noButton.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
      Math.pow(e.clientX - buttonCenterX, 2) + Math.pow(e.clientY - buttonCenterY, 2)
    );

    if (distance < 150) {
      const angle = Math.atan2(e.clientY - buttonCenterY, e.clientX - buttonCenterX);
      const newX = Math.cos(angle) * 150 + noButtonPos.x;
      const newY = Math.sin(angle) * 150 + noButtonPos.y;

      setNoButtonPos({
        x: Math.min(Math.max(newX, -200), 200),
        y: Math.min(Math.max(newY, -200), 200),
      });
    }
  };

  return (
    <section
      className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-[#FFF9FC] to-[#AEE2FF]/10"
      onMouseMove={handleMouseMove}
    >
      <div className="max-w-2xl mx-auto text-center">
        {!yesClicked ? (
          <div className="float-in space-y-12">
            <h2 className="text-5xl font-bold text-[#FFC7E3]" style={{fontFamily: 'var(--font-playfair-display)'}}>
              ME AND YOU FOREVER?
            </h2>

            <p className="text-xl text-[#644A5C] leading-relaxed" style={{fontFamily: 'var(--font-poppins)'}}>
              This is the moment that changes everything. The answer to this question 
              will define our forever. Will you be my forever person?
            </p>

            {/* Buttons */}
            <div className="flex gap-8 justify-center items-center relative h-32">
              {/* Yes Button */}
              <button
                onClick={() => setYesClicked(true)}
                className="px-12 py-4 bg-gradient-to-r from-[#81CAFF] to-[#DCC6FF] text-white rounded-full text-xl font-bold hover:shadow-2xl hover:shadow-[#81CAFF]/50 transition-all duration-300 relative z-10"
              >
                YES 💙
              </button>

              {/* No Button - Runs away */}
              <button
                ref={noButtonRef}
                onMouseEnter={() => setNoHovered(true)}
                onMouseLeave={() => setNoHovered(false)}
                style={{
                  transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                  transition: noHovered ? 'none' : 'all 0.3s ease-out',
                }}
                className="px-12 py-4 bg-gray-400 text-white rounded-full text-xl font-bold cursor-pointer absolute"
              >
                NO
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-12 animate-bounce">
            {/* Heart explosion */}
            <div className="relative h-40 flex justify-center items-center">
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className={`heart-explode absolute ${i % 2 === 0 ? 'text-[#81CAFF]' : 'text-white drop-shadow-[0_0_4px_rgba(0,0,0,0.1)]'}`}
                  style={{
                    fontSize: '3rem',
                    left: '50%',
                    top: '50%',
                    '--angle': `${(i / 12) * Math.PI * 2}rad`,
                  } as React.CSSProperties & { '--angle': string }}
                >
                  {i % 2 === 0 ? '💙' : '🤍'}
                </div>
              ))}
            </div>

            {/* Message */}
            <h2 className="text-6xl font-bold text-[#81CAFF]">
              Forever Starts With You 💙
            </h2>

            <div className="mt-12 space-y-6">
              {/* Penguins hugging */}
              <div className="flex justify-center gap-0">
                <svg className="w-40 h-48" viewBox="0 0 100 120" fill="none">
                  <circle cx="40" cy="35" r="20" fill="#4A90E2" />
                  <ellipse cx="40" cy="65" rx="18" ry="28" fill="#4A90E2" />
                  <ellipse cx="40" cy="70" rx="10" ry="20" fill="white" />
                  <circle cx="35" cy="32" r="3" fill="white" />
                  <circle cx="45" cy="32" r="3" fill="white" />
                  <ellipse cx="25" cy="55" rx="6" ry="18" fill="#4A90E2" transform="rotate(-30 25 55)" />
                  <ellipse cx="42" cy="95" rx="7" ry="8" fill="#F4A460" />
                  <ellipse cx="58" cy="95" rx="7" ry="8" fill="#F4A460" />
                </svg>

                <svg className="w-40 h-48" viewBox="0 0 100 120" fill="none">
                  <circle cx="60" cy="35" r="20" fill="#E8B4C8" />
                  <ellipse cx="60" cy="65" rx="18" ry="28" fill="#E8B4C8" />
                  <ellipse cx="60" cy="70" rx="10" ry="20" fill="white" />
                  <circle cx="55" cy="32" r="3" fill="white" />
                  <circle cx="65" cy="32" r="3" fill="white" />
                  <ellipse cx="75" cy="55" rx="6" ry="18" fill="#E8B4C8" transform="rotate(30 75 55)" />
                  <ellipse cx="42" cy="95" rx="7" ry="8" fill="#F4A460" />
                  <ellipse cx="58" cy="95" rx="7" ry="8" fill="#F4A460" />
                </svg>
              </div>

              <p className="text-2xl text-[#81CAFF] font-semibold">
                I love you forever 💙
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
