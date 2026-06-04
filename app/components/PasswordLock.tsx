'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import FloatingHearts from './FloatingHearts';

interface PasswordLockProps {
  onUnlock: () => void;
}

const letters = [
  { id: 1, title: 'Feelings For You', emoji: '💌' },
  { id: 2, title: 'Why You?', emoji: '💕' },
  { id: 3, title: 'Your Beauty', emoji: '✨' },
  { id: 4, title: 'Moments With You', emoji: '🌟' },
  { id: 5, title: 'Future With You', emoji: '🌹' },
  { id: 6, title: 'Acceptance', emoji: '💍' },
];

export default function PasswordLock({ onUnlock }: PasswordLockProps) {
  const [password, setPassword] = useState('');
  const [isWrong, setIsWrong] = useState(false);
  const [showLetters, setShowLetters] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('unlocked=true')) {
      setShowLetters(true);
    }
  }, []);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (password === '0716') {
      setShowLetters(true);
    } else {
      setIsWrong(true);
      setPassword('');
      setTimeout(() => setIsWrong(false), 500);
    }
  };




  const handleKeyClick = (key: string) => {
    if (key === '⌫') {
      setPassword((prev) => prev.slice(0, -1));
    } else if (key === 'C') {
      setPassword('');
    } else {
      if (password.length < 4) {
        setPassword((prev) => prev + key);
      }
    }
  };

  const keypadKeys = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    'C', '0', '⌫'
  ];

  if (!showLetters) {
    return (
      <div className="relative w-full h-screen h-dvh bg-gradient-to-b from-[#AEE2FF] via-[#DCC6FF] to-[#FFC7E3] flex items-center justify-center overflow-hidden p-4 md:p-8">
        <FloatingHearts />

        {/* SVG clip-path template (invisible definitions) */}
        <svg className="absolute w-0 h-0" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
              <path d="M 0.5, 0.185 C 0.365, 0.005 0.05, 0.05 0.05, 0.365 C 0.05, 0.635 0.365, 0.77 0.5, 0.905 C 0.635, 0.77 0.95, 0.635 0.95, 0.365 C 0.95, 0.05 0.635, 0.005 0.5, 0.185 Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="relative z-10 w-full max-w-5xl bg-white/20 backdrop-blur-md rounded-3xl p-4 md:p-10 shadow-2xl border border-white/40 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center max-h-[95vh] overflow-y-auto lg:overflow-visible">
          
          {/* Corner heart decorations */}
          <div className="absolute top-4 left-4 text-base md:text-lg opacity-75 pointer-events-none select-none z-30 animate-pulse">
            <span>💙</span>
          </div>
          <div className="absolute top-4 right-4 text-base md:text-lg opacity-75 pointer-events-none select-none z-30 animate-pulse">
            <span>💙</span>
          </div>
          <div className="absolute bottom-4 left-4 text-base md:text-lg opacity-75 pointer-events-none select-none z-30 animate-pulse">
            <span>💙</span>
          </div>
          <div className="absolute bottom-4 right-4 text-base md:text-lg opacity-75 pointer-events-none select-none z-30 animate-pulse">
            <span>💙</span>
          </div>
          {/* Left Column: Password Entry & Keyboard */}
          <div className="flex flex-col items-center justify-center space-y-6 w-full order-2 lg:order-1">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#5C1D3A] mb-2 drop-shadow-sm" style={{fontFamily: 'var(--font-playfair-display)'}}>
                A Love Written
              </h1>
              <p className="text-xl md:text-2xl font-bold text-[#8B2652] drop-shadow-sm" style={{fontFamily: 'var(--font-dancing-script)'}}>
                Only For You
              </p>
            </div>

            {/* Password Indicator & Form */}
            <form id="passcode-form" onSubmit={handleSubmit} className="w-full flex flex-col items-center space-y-5">
              
              {/* Passcode Visual Indicators */}
              <div className={`flex gap-3 justify-center ${isWrong ? 'shake-animation' : ''}`}>
                {[0, 1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className={`w-8 h-8 rounded-full border-2 border-[#AEE2FF] flex items-center justify-center transition-all duration-300 ${
                      password.length > index
                        ? index % 2 === 0
                          ? 'bg-gradient-to-br from-[#81CAFF] to-[#AEE2FF] border-transparent scale-110 shadow-md'
                          : 'bg-gradient-to-br from-white to-[#F0F8FF] border-[#AEE2FF] scale-110 shadow-md'
                        : 'bg-white/40'
                    }`}
                  >
                    {password.length > index ? (
                      <span className="text-[12px] select-none">
                        {index % 2 === 0 ? '💙' : '🤍'}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>

              {/* Passcode Input Slot */}
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    if (val.length <= 4) {
                      setPassword(val);
                    }
                  }}
                  placeholder="Enter passcode..."
                  maxLength={4}
                  className={`px-6 py-2.5 rounded-full border-2 border-[#DCC6FF] bg-white text-center text-[#5C1D3A] font-bold placeholder-[#8B2652]/60 focus:outline-none focus:border-[#FFC7E3] focus:ring-2 focus:ring-[#FFC7E3]/50 w-64 ${isWrong ? 'shake-animation' : ''}`}
                />
              </div>

              {/* Custom Keyboard Structure */}
              <div className={`w-full max-w-[280px] ${isWrong ? 'shake-animation' : ''}`}>
                <div className="grid grid-cols-3 gap-3">
                  {keypadKeys.map((key) => {
                    const isSpecial = key === 'C' || key === '⌫';
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleKeyClick(key)}
                        className={`h-14 rounded-2xl flex flex-col items-center justify-center text-lg font-bold transition-all duration-200 cursor-pointer shadow-sm select-none border border-white/20
                          ${isSpecial 
                            ? 'bg-white/20 text-[#8B2652]/80 hover:bg-white/40 hover:text-[#8B2652] active:scale-95 text-xs' 
                            : 'bg-white/50 text-[#5C1D3A] hover:bg-gradient-to-r hover:from-[#FF8EBE]/20 hover:to-[#C19EFF]/20 hover:scale-105 active:scale-95'
                          }
                        `}
                      >
                        <span className={isSpecial ? 'font-semibold' : 'text-xl'}>{key}</span>
                        {!isSpecial && (
                          <span className="text-[8px] opacity-40 uppercase tracking-widest mt-0.5 font-normal">
                            {key === '2' ? 'abc' : key === '3' ? 'def' : key === '4' ? 'ghi' : key === '5' ? 'jkl' : key === '6' ? 'mno' : key === '7' ? 'pqrs' : key === '8' ? 'tuv' : key === '9' ? 'wxyz' : ' '}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

            </form>
          </div>

          {/* Right Column: Heart Frame Penguins */}
          <div className="flex flex-col items-center justify-center w-full order-1 lg:order-2">
            <div className="relative w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 aspect-square flex items-center justify-center heart-sway">
              {/* Soft glow behind the heart */}
              <div className="absolute inset-4 bg-[#FF8EBE]/20 rounded-full blur-3xl scale-95 animate-pulse pointer-events-none z-0" />
              
              {/* Clipped Penguins Image */}
              <div 
                className="w-full h-full bg-white/20 backdrop-blur-sm relative z-10 transition-transform duration-500 hover:scale-[1.02] overflow-hidden shadow-2xl"
                style={{ clipPath: 'url(#heart-clip)' }}
              >
                <img
                  src="/home.png"
                  alt="Sweet memories inside heart"
                  className="w-full h-full object-cover select-none scale-105"
                />
              </div>

              {/* Overlay Heart Gradient Border */}
              <svg 
                viewBox="0 0 100 100" 
                className="absolute inset-0 w-full h-full pointer-events-none z-20 drop-shadow-[0_0_10px_rgba(255,142,190,0.7)]"
              >
                <path 
                  d="M 50, 18.5 C 36.5, 0.5 5, 5 5, 36.5 C 5, 63.5 36.5, 77 50, 90.5 C 63.5, 77 95, 63.5 95, 36.5 C 95, 5 63.5, 0.5 50, 18.5 Z" 
                  fill="none" 
                  stroke="url(#heartBorderGradient)" 
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-pulse"
                />
                <defs>
                  <linearGradient id="heartBorderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF8EBE" />
                    <stop offset="50%" stopColor="#FFC7E3" />
                    <stop offset="100%" stopColor="#C19EFF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Submit Button — under image */}
            <button
              type="submit"
              form="passcode-form"
              className="mt-5 px-10 py-2.5 bg-gradient-to-r from-[#81CAFF] to-[#C19EFF] text-white rounded-full hover:shadow-lg hover:shadow-[#81CAFF]/40 transition-all duration-300 font-bold tracking-wide cursor-pointer active:scale-95"
            >
              Unlock 💙
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2a1f1a] relative overflow-hidden">
      {/* Full-page image with clickable overlay regions */}
      <div className="relative w-full max-w-6xl mx-auto select-none">
        <img 
          src="/letters-grid.jpg" 
          alt="Letters From My Heart" 
          className="w-full h-auto rounded-lg shadow-2xl"
          draggable={false}
        />
        
        {/* Invisible clickable overlay regions */}
        {/* Top row: 3 columns — Header (no link), Feelings For You, Why You? */}
        
        {/* Feelings For You — top row, middle card */}
        <Link href="/letter/1" className="absolute block hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer" style={{ top: '0%', left: '33.3%', width: '33.4%', height: '50%' }}>
          <span className="sr-only">Feelings For You</span>
        </Link>
        
        {/* Why You? — top row, right card */}
        <Link href="/letter/2" className="absolute block hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer" style={{ top: '0%', left: '66.7%', width: '33.3%', height: '50%' }}>
          <span className="sr-only">Why You?</span>
        </Link>
        
        {/* Bottom row: 4 columns — Your Beauty, Moments With You, Future With You, Acceptance */}
        
        {/* Your Beauty — bottom row, 1st card */}
        <Link href="/letter/3" className="absolute block hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer" style={{ top: '50%', left: '0%', width: '25%', height: '50%' }}>
          <span className="sr-only">Your Beauty</span>
        </Link>
        
        {/* Moments With You — bottom row, 2nd card */}
        <Link href="/letter/4" className="absolute block hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer" style={{ top: '50%', left: '25%', width: '25%', height: '50%' }}>
          <span className="sr-only">Moments With You</span>
        </Link>
        
        {/* Future With You — bottom row, 3rd card */}
        <Link href="/letter/5" className="absolute block hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer" style={{ top: '50%', left: '50%', width: '25%', height: '50%' }}>
          <span className="sr-only">Future With You</span>
        </Link>
        
        {/* Acceptance — bottom row, 4th card */}
        <Link href="/letter/6" className="absolute block hover:bg-white/10 transition-all duration-300 rounded-lg cursor-pointer" style={{ top: '50%', left: '75%', width: '25%', height: '50%' }}>
          <span className="sr-only">Acceptance</span>
        </Link>
      </div>
    </div>
  );
}
