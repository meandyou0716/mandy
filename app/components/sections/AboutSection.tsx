'use client';

export default function AboutSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-[#FFF9FC] via-[#AEE2FF]/20 to-[#FFC7E3]/10">
      <div className="max-w-2xl mx-auto float-in">
        <h2 className="text-5xl font-bold text-center mb-8 text-[#FFC7E3]" style={{fontFamily: 'var(--font-playfair-display)'}}>
          About Him
        </h2>
        
        <div className="space-y-6 text-lg leading-relaxed text-[#644A5C]" style={{fontFamily: 'var(--font-poppins)'}}>
          <p>
            There are people in life who change the very fabric of your being, and you are one of them. 
            The way you exist in this world is nothing short of extraordinary. You are gentle, kind, and 
            possess a purity of heart that takes my breath away every single day.
          </p>
          
          <p>
            With you, I have discovered what true love feels like. It&apos;s not the passionate fire that 
            consumes—it&apos;s the peaceful silence that says everything. When you&apos;re beside me, the chaos of 
            the world fades away, and all that remains is this quiet, profound sense of safety and belonging.
          </p>
          
          <p>
            I have loved before, but never like this. Never with such completeness, such vulnerability, 
            such unwavering certainty. You didn&apos;t just capture my heart; you transformed it. You showed me 
            what it means to love selflessly, to trust completely, and to feel safe in someone&apos;s arms.
          </p>
          
          <p>
            You are my peace in a world of chaos. You are the reason I believe in forever. And I promise 
            to spend the rest of my life cherishing you, protecting you, and loving you the way you deserve 
            to be loved—completely, passionately, and eternally.
          </p>
        </div>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-4 mt-12 select-none">
          <span className="text-4xl text-[#81CAFF] drop-shadow-[0_0_8px_rgba(129,202,255,0.6)]">♥</span>
          <span className="text-4xl text-white drop-shadow-[0_0_8px_rgba(0,0,0,0.05)]">♥</span>
          <span className="text-4xl text-[#81CAFF] drop-shadow-[0_0_8px_rgba(129,202,255,0.6)]">♥</span>
        </div>
      </div>
    </section>
  );
}
