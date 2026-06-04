'use client';

export default function MomentsSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-[#FFF9FC] to-[#AEE2FF]/10">
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-5xl font-bold text-center mb-16 text-[#FFC7E3]" style={{fontFamily: 'var(--font-playfair-display)'}}>
          Moments With You
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Placeholder for 3 images */}
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 float-in"
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              {/* Placeholder - ready for AI-generated images */}
              <div className="w-full h-80 bg-gradient-to-br from-[#FFC7E3] via-[#DCC6FF] to-[#AEE2FF] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📸</div>
                  <p className="text-white font-semibold">Memory {idx}</p>
                  <p className="text-sm text-white/80 mt-2">Add your moment here</p>
                </div>
              </div>
              
              {/* Cute penguin stickers */}
              <div className="absolute top-4 left-4 text-3xl opacity-70 hover:opacity-100 transition-opacity">🐧</div>
              <div className="absolute bottom-4 right-4 text-3xl opacity-70 hover:opacity-100 transition-opacity select-none">💙</div>
            </div>
          ))}
        </div>

        {/* Text about moments */}
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <p className="text-lg text-[#644A5C] leading-relaxed" style={{fontFamily: 'var(--font-poppins)'}}>
            Every moment spent with you is precious. From the smallest gesture to the grandest adventures, 
            each memory is a treasure I hold close to my heart. These captured moments are just glimpses of 
            the beautiful journey we&apos;re building together.
          </p>
        </div>
      </div>
    </section>
  );
}
