'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function FinalProposalSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [noAttempts, setNoAttempts] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [showErrorPopup, setShowErrorPopup] = useState(false);

  const triggerConfetti = () => {
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  const handleYes = async () => {
    setAccepted(true);
    triggerConfetti();
    
    const now = new Date();
    await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subject: "He Said YES ❤️",
        body: `Good News!\n\nHe accepted the proposal.\n\nDate: ${now.toLocaleDateString()}\nTime: ${now.toLocaleTimeString()}\n\nHe clicked YES on the final proposal letter.\n\nOur love story continues forever. ❤️`
      })
    }).catch(e => console.error(e));
  };

  const handleNoAttempt = async () => {
    const newCount = noAttempts + 1;
    setNoAttempts(newCount);
    
    if (newCount === 5) {
      setShowErrorPopup(true);
    } else {
      // Move button
      const newX = (Math.random() - 0.5) * 300;
      const newY = (Math.random() - 0.5) * 200;
      setNoPosition({ x: newX, y: newY });
    }

    const now = new Date();
    await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subject: "Attempted To Click NO 😤",
        body: `Alert!\n\nSomeone attempted to click NO.\n\nNumber of Attempts: ${newCount}\n\nCurrent Time: ${now.toLocaleTimeString()}\n\nEmergency Action:\nConvince him to click YES.`
      })
    }).catch(e => console.error(e));
  };

  const closeErrorPopup = () => {
    setShowErrorPopup(false);
  };

  const getReactionMessage = () => {
    if (noAttempts === 1) return { emoji: "😠", text: "Excuse me?! Why are you trying to press NO?" };
    if (noAttempts === 2) return { emoji: "😡", text: "You read six letters and THIS is your choice?" };
    if (noAttempts === 3) return { emoji: "🥺", text: "The penguins are crying..." };
    if (noAttempts === 4) return { emoji: "😤", text: "NO button is currently unavailable." };
    if (noAttempts >= 6 && noAttempts < 10) return { emoji: "❤️", text: "Nice try. The only available option is YES." };
    return null;
  };

  const reaction = getReactionMessage();

  return (
    <div className="w-full flex flex-col items-center justify-center py-20 px-4 mt-20 relative overflow-hidden bg-gradient-to-b from-transparent to-[#FFF0F5] rounded-t-[100px]">
      
      {/* Sparkles / Particles for Vintage Aesthetic */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-10 left-20 animate-pulse text-2xl text-[#FF69B4]">✨</div>
        <div className="absolute bottom-40 right-20 animate-pulse text-3xl text-[#FF1493]" style={{ animationDelay: '1s'}}>💖</div>
        <div className="absolute top-40 right-40 animate-pulse text-xl text-[#FFC0CB]" style={{ animationDelay: '0.5s'}}>✨</div>
        <div className="absolute bottom-20 left-40 animate-pulse text-2xl text-[#FF69B4]" style={{ animationDelay: '1.5s'}}>✨</div>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen && !accepted && (
          <motion.div
            key="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center cursor-pointer group"
            onClick={() => setIsOpen(true)}
          >
            <div className="relative w-80 h-56 bg-[#f4e1c1] rounded-lg shadow-2xl overflow-hidden border border-[#d4b895] flex items-center justify-center transition-transform duration-500 group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(255,105,180,0.4)]">
              {/* Envelope flap back */}
              <div className="absolute top-0 w-0 h-0 border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent border-t-[110px] border-t-[#e3ccaa] z-0"></div>
              {/* Envelope content hint */}
              <div className="absolute w-72 h-48 bg-white/80 top-4 shadow-sm z-10 flex items-center justify-center">
                <span className="text-[#FF69B4] text-4xl">💌</span>
              </div>
              {/* Envelope bottom flap */}
              <div className="absolute bottom-0 w-0 h-0 border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent border-b-[130px] border-b-[#d4b895] z-20 shadow-[-10px_-10px_10px_rgba(0,0,0,0.05)]"></div>
              {/* Envelope side flaps */}
              <div className="absolute left-0 w-0 h-0 border-t-[112px] border-t-transparent border-b-[112px] border-b-transparent border-l-[160px] border-l-[#e8d2b3] z-20"></div>
              <div className="absolute right-0 w-0 h-0 border-t-[112px] border-t-transparent border-b-[112px] border-b-transparent border-r-[160px] border-r-[#e8d2b3] z-20"></div>
              {/* Wax Seal */}
              <div className="absolute z-30 w-16 h-16 bg-[#8B0000] rounded-full shadow-lg flex items-center justify-center top-[100px] left-[128px]">
                <span className="text-[#d4af37] text-2xl font-serif">♥</span>
              </div>
            </div>
            <p className="mt-8 text-[#FF1493] text-xl font-bold italic drop-shadow-sm" style={{ fontFamily: 'var(--font-dancing-script)'}}>
              Click to open your final letter...
            </p>
          </motion.div>
        )}

        {isOpen && !accepted && (
          <motion.div
            key="proposal"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="w-full max-w-2xl bg-white/40 backdrop-blur-xl border border-white/60 p-10 rounded-3xl shadow-2xl flex flex-col items-center text-center relative"
          >
            <h2 className="text-3xl md:text-4xl text-[#5C1D3A] mb-8 font-bold leading-relaxed" style={{ fontFamily: 'var(--font-playfair-display)'}}>
              After all these letters, there is only one question left...
            </h2>
            
            <h1 className="text-4xl md:text-5xl text-[#FF1493] font-extrabold mb-12 drop-shadow-md" style={{ fontFamily: 'var(--font-dancing-script)'}}>
              ❤️ Will You Be Mine Forever? ❤️
            </h1>

            {reaction && noAttempts < 10 && (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mb-8 p-4 bg-[#FFF0F5] border border-[#FFC0CB] rounded-2xl shadow-inner flex flex-col items-center"
              >
                <span className="text-4xl mb-2">{reaction.emoji}</span>
                <p className="text-[#FF1493] font-bold text-lg">{reaction.text}</p>
              </motion.div>
            )}

            <div className="flex flex-row items-center justify-center gap-8 min-h-[100px] relative w-full mt-4">
              <button
                onClick={handleYes}
                className="px-10 py-4 bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white text-2xl font-bold rounded-full shadow-[0_10px_20px_rgba(255,20,147,0.4)] hover:scale-110 hover:shadow-[0_15px_30px_rgba(255,20,147,0.6)] transition-all z-50 cursor-pointer"
              >
                💖 YES
              </button>

              {noAttempts < 6 && (
                <motion.button
                  animate={{ x: noPosition.x, y: noPosition.y }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  onHoverStart={handleNoAttempt}
                  onClick={handleNoAttempt}
                  className="px-10 py-4 bg-white text-[#FF1493] border-2 border-[#FFC0CB] text-2xl font-bold rounded-full shadow-lg z-40 absolute right-[10%] cursor-pointer"
                >
                  💔 NO
                </motion.button>
              )}

              {noAttempts >= 6 && noAttempts < 10 && (
                <button
                  onClick={handleNoAttempt}
                  className="px-10 py-4 bg-transparent text-[#FF1493] text-xl font-bold rounded-full z-40 opacity-0 cursor-pointer absolute right-[10%]"
                >
                  Hidden NO
                </button>
              )}
            </div>
          </motion.div>
        )}

        {accepted && (
          <motion.div
            key="success"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-3xl bg-white/60 backdrop-blur-2xl border-2 border-[#FFC0CB] p-12 rounded-3xl shadow-[0_0_100px_rgba(255,105,180,0.5)] flex flex-col items-center text-center z-50 relative"
          >
            <h1 className="text-5xl md:text-7xl text-[#FF1493] font-extrabold mb-8 drop-shadow-lg" style={{ fontFamily: 'var(--font-dancing-script)'}}>
              💍 Forever Starts Now 💍
            </h1>
            
            <p className="text-2xl md:text-3xl text-[#5C1D3A] font-bold mb-6" style={{ fontFamily: 'var(--font-playfair-display)'}}>
              You just made me the happiest girl in the world. ❤️
            </p>
            
            <p className="text-xl md:text-2xl text-[#8B2652] mb-10 italic">
              Thank you for choosing us.<br/><br/>
              I promise to love you, support you, protect our love, and choose you every single day.
            </p>

            <div className="w-64 h-64 relative animate-bounce flex items-center justify-center text-8xl">
              🐧🐧
              <span className="absolute top-0 text-red-500 animate-pulse">❤️</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popups */}
      <AnimatePresence>
        {showErrorPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="bg-white p-8 rounded-3xl max-w-md w-full text-center border-4 border-red-500 shadow-2xl"
            >
              <h3 className="text-3xl text-red-600 font-bold mb-4">💢 Application Error</h3>
              <p className="text-xl text-gray-800 mb-8 font-semibold">NO is not a valid answer.</p>
              <button 
                onClick={closeErrorPopup}
                className="px-8 py-3 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors cursor-pointer"
              >
                Choose YES Instead
              </button>
            </motion.div>
          </motion.div>
        )}

        {isOpen && !accepted && noAttempts >= 10 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#FFF0F5]/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="bg-white p-12 rounded-3xl max-w-2xl w-full text-center border-4 border-[#FF1493] shadow-[0_0_100px_rgba(255,20,147,0.8)] flex flex-col items-center"
            >
              <div className="text-6xl mb-6 animate-pulse">❤️❤️❤️</div>
              <h2 className="text-4xl text-[#5C1D3A] font-bold mb-6 leading-relaxed" style={{ fontFamily: 'var(--font-playfair-display)'}}>
                I'll keep asking in every lifetime.
              </h2>
              <h1 className="text-5xl text-[#FF1493] font-extrabold mb-12" style={{ fontFamily: 'var(--font-dancing-script)'}}>
                Will You Be Mine Forever?
              </h1>
              <button
                onClick={handleYes}
                className="px-16 py-6 bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white text-4xl font-bold rounded-full shadow-[0_10px_20px_rgba(255,20,147,0.4)] hover:scale-110 hover:shadow-[0_15px_30px_rgba(255,20,147,0.6)] transition-all cursor-pointer animate-bounce"
              >
                💖 YES
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
