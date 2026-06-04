'use client';

export default function FutureSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-[#FFF9FC] to-[#AEE2FF]/10">
      <div className="max-w-2xl mx-auto float-in">
        <h2 className="text-5xl font-bold text-center mb-8 text-[#FFC7E3]" style={{fontFamily: 'var(--font-playfair-display)'}}>
          Our Future
        </h2>

        <div className="space-y-8">
          {/* Timeline items */}
          <div className="relative pl-8 border-l-4 border-[#FFC7E3] space-y-8">
            {/* Item 1 */}
            <div className="relative">
              <div className="absolute -left-4 w-6 h-6 bg-[#FFC7E3] rounded-full border-4 border-white"></div>
              <h3 className="text-2xl font-bold text-[#FFC7E3] mb-2" style={{fontFamily: 'var(--font-playfair-display)'}}>Traveling Together</h3>
              <p className="text-[#644A5C] leading-relaxed" style={{fontFamily: 'var(--font-poppins)'}}>
                I want to explore this beautiful world with you. To visit places that take our breath away, 
                to experience new cultures together, and to create memories in every corner of the globe. 
                Every journey becomes an adventure when you&apos;re by my side.
              </p>
            </div>

            {/* Item 2 */}
            <div className="relative">
              <div className="absolute -left-4 w-6 h-6 bg-[#DCC6FF] rounded-full border-4 border-white"></div>
              <h3 className="text-2xl font-bold text-[#DCC6FF] mb-2" style={{fontFamily: 'var(--font-playfair-display)'}}>Building Our Life</h3>
              <p className="text-[#644A5C] leading-relaxed" style={{fontFamily: 'var(--font-poppins)'}}>
                I envision a peaceful home filled with love and laughter. A sanctuary where we support each 
                other's dreams, celebrate victories together, and weather any storm as one. Building this life 
                with you is my greatest aspiration.
              </p>
            </div>

            {/* Item 3 */}
            <div className="relative">
              <div className="absolute -left-4 w-6 h-6 bg-[#AEE2FF] rounded-full border-4 border-white"></div>
              <h3 className="text-2xl font-bold text-[#AEE2FF] mb-2" style={{fontFamily: 'var(--font-playfair-display)'}}>Growing Old Together</h3>
              <p className="text-[#644A5C] leading-relaxed" style={{fontFamily: 'var(--font-poppins)'}}>
                I want to grow old with you, watching us evolve and transform together. To hold your hand 
                through every season of life, to laugh at our memories, and to know that I chose right—you, 
                forever and always.
              </p>
            </div>

            {/* Item 4 */}
            <div className="relative">
              <div className="absolute -left-4 w-6 h-6 bg-[#FFC7E3] rounded-full border-4 border-white"></div>
              <h3 className="text-2xl font-bold text-[#FFC7E3] mb-2" style={{fontFamily: 'var(--font-playfair-display)'}}>Forever Love</h3>
              <p className="text-[#644A5C] leading-relaxed" style={{fontFamily: 'var(--font-poppins)'}}>
                This isn&apos;t just about a future—it&apos;s about forever. A promise to love you completely, to 
                be your constant, your home, your everything. Through all the changes life brings, my love 
                for you will remain the one constant, growing stronger with each passing day.
              </p>
            </div>
          </div>
        </div>

        {/* Decorative element */}
        <div className="flex justify-center gap-3 mt-12 select-none">
          <span className="text-3xl text-[#AEE2FF]">💙</span>
          <span className="text-3xl text-white drop-shadow-[0_0_4px_rgba(0,0,0,0.1)]">🤍</span>
          <span className="text-3xl text-[#AEE2FF]">💙</span>
        </div>
      </div>
    </section>
  );
}
