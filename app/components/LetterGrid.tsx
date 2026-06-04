'use client';

import Link from 'next/link';
import FloatingHearts from './FloatingHearts';

const letters = [
  { id: 1, title: 'Feelings For You', emoji: '💌' },
  { id: 2, title: 'Why You?', emoji: '💕' },
  { id: 3, title: 'Your Beauty', emoji: '✨' },
  { id: 4, title: 'Moments With You', emoji: '🌟' },
  { id: 5, title: 'Future With You', emoji: '🌹' },
  { id: 6, title: 'Acceptance', emoji: '💍' },
];

export default function LetterGrid() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#AEE2FF] via-[#FFF9FC] to-[#FFC7E3]/10 py-20 px-6 relative overflow-hidden">
      <FloatingHearts />
      
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-20 text-center">
        <h1 
          className="text-6xl font-bold text-[#FFC7E3] mb-4"
          style={{ fontFamily: 'var(--font-playfair-display)' }}
        >
          Letters From My Heart
        </h1>
        <p 
          className="text-xl text-[#644A5C]"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          Click on each letter to read my deepest feelings
        </p>
      </div>

      {/* Letter Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {letters.map((letter) => (
          <Link key={letter.id} href={`/letter/${letter.id}`}>
            <div className="group cursor-pointer h-80 float-in">
              {/* Letter Envelope Card */}
              <div className="relative w-full h-full bg-gradient-to-br from-[#FFC7E3] to-[#DCC6FF] rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:rotate-1 p-8 flex flex-col items-center justify-center">
                {/* Envelope Flap Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#FFC7E3]/80 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="relative z-10 text-center">
                  <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    {letter.emoji}
                  </div>
                  <h2 
                    className="text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: 'var(--font-playfair-display)' }}
                  >
                    {letter.title}
                  </h2>
                  <p className="text-white/80 text-sm">
                    Click to read...
                  </p>
                </div>

                {/* Decorative seal */}
                <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-white/30 flex items-center justify-center">
                  <span className="text-xl">♥</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-20 text-center">
        <p 
          className="text-[#DCC6FF] text-lg"
          style={{ fontFamily: 'var(--font-dancing-script)' }}
        >
          Take your time reading each one...
        </p>
      </div>
    </div>
  );
}
