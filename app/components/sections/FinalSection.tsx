'use client';

export default function FinalSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-[#FFF9FC] to-[#FFC7E3]/10 relative overflow-hidden">
      {/* Glowing particles background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full sparkle ${i % 2 === 0 ? 'bg-[#81CAFF]' : 'bg-white'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <div className="space-y-12 float-in">
          {/* Large glowing title */}
          <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFC7E3] via-[#DCC6FF] to-[#AEE2FF] pulse-glow" style={{fontFamily: 'var(--font-playfair-display)'}}>
            ME AND YOU
          </h1>

          {/* Romantic quote */}
          <div className="space-y-6">
            <p className="text-3xl font-light text-[#644A5C] italic" style={{fontFamily: 'var(--font-dancing-script)'}}>
              &quot;In every lifetime, I would still choose you.&quot;
            </p>

            <div className="flex justify-center gap-6 text-5xl select-none">
              <span>💙</span>
              <span>🤍</span>
              <span>💙</span>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-4 text-lg text-[#644A5C] leading-relaxed max-w-xl mx-auto" style={{fontFamily: 'var(--font-poppins)'}}>
            <p>
              You are my forever person. My home. My heart. My everything.
            </p>
            <p>
              Thank you for choosing me. Thank you for loving me. Thank you for being the one 
              I get to spend forever with.
            </p>
            <p className="text-[#81CAFF] font-semibold text-xl">
              I love you endlessly. 💙
            </p>
          </div>

          {/* Decorative footer */}
          <div className="pt-12 space-y-4">
            <div className="flex justify-center gap-2 select-none">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl text-[#81CAFF]">✨</span>
              ))}
            </div>
            <p className="text-sm text-[#DCC6FF]">Forever starts now.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
