'use client';

import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  left: number;
  type: 'blue' | 'white';
  size: number;
  rotation: number;
  duration: number;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [nextId, setNextId] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: nextId,
          left: Math.random() * 100,
          type: Math.random() > 0.5 ? 'blue' : 'white',
          size: Math.floor(Math.random() * 20) + 16, // sizes 16px to 36px
          rotation: Math.floor(Math.random() * 60) - 30, // -30deg to 30deg
          duration: Math.random() * 2 + 3, // 3s to 5s float duration
        },
      ]);
      setNextId((prev) => prev + 1);
    }, 600); // speed up spawning slightly for a richer look

    return () => clearInterval(interval);
  }, [nextId]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHearts((prev) => prev.slice(1));
    }, 5000);

    return () => clearTimeout(timer);
  }, [hearts.length]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className={`absolute pointer-events-none transition-opacity select-none ${
            heart.type === 'blue'
              ? 'text-[#81CAFF] drop-shadow-[0_0_8px_rgba(129,202,255,0.8)]'
              : 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.95)]'
          }`}
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            fontSize: `${heart.size}px`,
            transform: `rotate(${heart.rotation}deg)`,
            animation: `float ${heart.duration}s ease-in forwards`,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
}
