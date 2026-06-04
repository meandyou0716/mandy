'use client';

import { useState } from 'react';
import AboutSection from './sections/AboutSection';
import LettersSection from './sections/LettersSection';
import MomentsSection from './sections/MomentsSection';
import FutureSection from './sections/FutureSection';
import AcceptanceSection from './sections/AcceptanceSection';
import FinalSection from './sections/FinalSection';
import FloatingHearts from './FloatingHearts';

export default function MainWebsite() {
  return (
    <main className="w-full bg-gradient-to-b from-blue-50 via-pink-50 to-blue-50">
      <FloatingHearts />

      {/* Navigation/Music Toggle */}
      <nav className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center p-6 bg-white/30 backdrop-blur">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-blue-400 bg-clip-text text-transparent">
          ME AND YOU
        </h1>
      </nav>

      {/* Sections */}
      <div className="pt-20">
        <AboutSection />
        <LettersSection />
        <MomentsSection />
        <FutureSection />
        <AcceptanceSection />
        <FinalSection />
      </div>
    </main>
  );
}
