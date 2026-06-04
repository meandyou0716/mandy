'use client';

import { useState } from 'react';

interface Letter {
  id: number;
  title: string;
  content: string;
}

interface LetterCardProps {
  letter: Letter;
  isOpen: boolean;
  onToggle: () => void;
}

export default function LetterCard({ letter, isOpen, onToggle }: LetterCardProps) {
  return (
    <div
      onClick={onToggle}
      className="cursor-pointer h-full transition-transform duration-300 hover:scale-105"
    >
      {!isOpen ? (
        // Closed envelope
        <div className="bg-gradient-to-br from-[#FFC7E3] to-[#DCC6FF] rounded-lg p-8 h-64 flex flex-col items-center justify-center text-center shadow-lg hover:shadow-xl transition-shadow border border-white/30">
          <div className="text-4xl mb-4">✉️</div>
          <h3 className="text-xl font-extrabold text-white drop-shadow-sm" style={{fontFamily: 'var(--font-playfair-display)'}}>{letter.title}</h3>
          <p className="text-white font-bold text-sm mt-4">Click to open...</p>
        </div>
      ) : (
        // Open letter
        <div className="bg-white rounded-lg p-8 shadow-xl border-2 border-[#FFC7E3] min-h-96 overflow-y-auto">
          <h3 className="text-2xl font-extrabold text-[#5C1D3A] mb-6 drop-shadow-sm" style={{fontFamily: 'var(--font-playfair-display)'}}>{letter.title}</h3>
          <div className="text-[#4A1A35] font-semibold space-y-4 text-justify leading-relaxed text-lg animate-fade-in" style={{fontFamily: 'var(--font-poppins)'}}>
            {letter.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <div className="flex justify-center mt-6 gap-2">
            <span className="text-2xl text-[#8B2652]">♥</span>
            <span className="text-2xl text-[#C19EFF]">♥</span>
            <span className="text-2xl text-[#8B2652]">♥</span>
          </div>
        </div>
      )}
    </div>
  );
}
