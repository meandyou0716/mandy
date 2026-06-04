'use client';

import { useState } from 'react';
import LetterCard from '../LetterCard';

const letters = [
  {
    id: 1,
    title: 'The Feelings I Had For Him',
    content: `From the moment I truly saw you, I knew something had shifted within me. This wasn't infatuation or fleeting attraction—this was the gentle awakening of a love so pure and selfless that it frightened me with its intensity.

I love you without conditions, without expectations. My love for you is not about what you can give me, but about the privilege of giving you everything I have. It's in the small moments—the way you smile, how you listen, the kindness in your eyes—that I feel this love deepen.

This emotional connection we share transcends the physical. It's a meeting of souls, a recognition that we were meant to find each other. Your presence has become my compass, your happiness my greatest joy, and your love my greatest blessing.`,
  },
  {
    id: 2,
    title: 'Why Him',
    content: `Among all the people in this world, you are the one who brings me peace. Not excitement that fades, but a deep, abiding peace that comes from knowing I&apos;m truly understood.

I trust you with the fragile pieces of my heart. You handle my vulnerabilities with gentleness, and in your arms, I find a safety I&apos;ve never known before. There's no need to pretend or protect myself when I'm with you.

Nobody compares because nobody else is you. The way you love, the way you think, the way you make me feel—it's uniquely, perfectly you. In a world of billions, my heart chose you, and every day I&apos;m grateful for that choice.`,
  },
  {
    id: 3,
    title: 'His Appearance',
    content: `Your eyes—oh, they're windows to your soul. When you look at me, I see kindness, warmth, and a depth of emotion that makes my heart skip a beat. There's an honesty in your gaze that I find breathtaking.

Your smile is my favorite work of art. It lights up not just your face but my entire world. When you laugh, genuinely laugh, it's like watching the sun break through clouds. Your expressions are so sincere, so full of feeling.

You are beautiful to me—not because of perfection, but because of authenticity. The way you carry yourself, the grace in your movements, the tenderness in your touch—it all combines to create someone truly handsome in every sense of the word.`,
  },
  {
    id: 4,
    title: 'Moments With Him',
    content: `Every moment with you is a moment I want to hold onto forever. Whether we're laughing at something silly or sitting in comfortable silence, there's a warmth that surrounds us like a protective cocoon.

The happiness I feel around you is unlike anything else. It's not just joy—it's a deep contentment, a sense of being exactly where I'm supposed to be. Your presence brings out the best version of myself.

Even in simple moments—walking hand in hand, sharing a meal, late-night conversations—I feel an overwhelming sense of peace. You make me feel safe, loved, and home. Every second with you is a moment I treasure deeply.`,
  },
  {
    id: 5,
    title: 'Future With Him',
    content: `I envision a future where we explore the world together, creating memories in every corner of this beautiful planet. I want to travel with you, to see your face light up as you discover new places and experience new things.

I want to grow old with you. Not just live, but truly grow—supporting each other through challenges, celebrating victories, and building a life of peace and purpose. I want to wake up next to you every morning and fall asleep holding you every night.

Forever with you means building a sanctuary together, a peaceful life filled with laughter, love, and the kind of companionship that only deepens with time. It means being your constant, your home, your forever person.`,
  },
  {
    id: 6,
    title: 'Acceptance',
    content: `This is the moment that changes everything. This is where I ask you the most important question of my life.

The answer to this question will define our forever. Not just the future we build, but the promise of a love that endures through all seasons. 

Are you ready to choose me, as I have already chosen you with my whole heart?`,
  },
];

export default function LettersSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-b from-[#FFF9FC] to-[#AEE2FF]/10">
      <div className="max-w-6xl mx-auto w-full">
        <h2 className="text-5xl font-bold text-center mb-16 text-[#FFC7E3]" style={{fontFamily: 'var(--font-playfair-display)'}}>
          Letters to My Heart
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {letters.map((letter) => (
            <LetterCard
              key={letter.id}
              letter={letter}
              isOpen={openId === letter.id}
              onToggle={() => setOpenId(openId === letter.id ? null : letter.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
