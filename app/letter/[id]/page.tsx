'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import FloatingHearts from '@/components/FloatingHearts';
import FinalProposalSection from '@/components/FinalProposalSection';

const letterContent = {
  1: {
    title: 'The Feelings I Have For You',
    subtitle: 'Pure Love',
    image: '/letter-1-feelings.jpg',
    fullImage: '/letter-1-new.png',
    content: `My dearest,

When I think about you, my heart doesn't just flutter—it soars. The feelings I have are beyond words, deeper than any ocean, more infinite than the stars themselves.

What I feel for you is pure. Untainted. Selfless. It's the kind of love that asks nothing but your happiness. Every beat of my heart is a reminder that you exist, and that you're mine.

You've changed me in the most beautiful way. I was incomplete before you, and I didn't even know it. But the moment I saw you, everything clicked into place. You're not just my love—you're my home, my refuge, my greatest blessing.

There's no condition to this love. No "what if" or "maybe." You are simply everything to me, and I'd spend eternity falling in love with you again and again.

Forever yours,
Your one true love 💙`,
  },
  2: {
    title: 'Why You?',
    subtitle: 'Because You\'re Everything',
    image: '/letter-2-why-you.jpg',
    fullImage: '/letter-2-new.png',
    content: `My sweetest love,

People always ask—what makes him so special? And the answer is simple: everything.

You bring me comfort like nothing else can. In your arms, the world disappears, and it's just us in our perfect moment. There's a peace that washes over me when I'm with you, a feeling that everything is going to be okay because you're here.

I trust you completely. With my heart, my dreams, my fears, my hopes. You've never once made me question whether you'd be there. You just... are. Steady. Strong. Real.

Nobody compares to you. Not because they aren't good people, but because nobody makes me feel the way you do. Nobody understands me like you do. Nobody loves me like you do.

You are my safe place in an unsafe world. My constant in a world of change. My reason to believe in love.

That's why you. Because you're the one.

All my love,
Your devoted heart 💙`,
  },
  3: {
    title: 'Your Beauty',
    subtitle: 'More Than Skin Deep',
    image: '/letter-3-beauty.jpg',
    fullImage: '/letter-3-new.png',
    content: `My gorgeous love,

Let me tell you what I see when I look at you.

I see eyes that hold the kindest soul I've ever known. Eyes that look at me like I'm the most precious thing in your world. There's warmth in them, a gentle light that melts my heart every single time.

Your smile. Oh, that beautiful smile that changes my entire day. It's not just beautiful—it's pure magic. When you smile at me, it feels like the sun breaking through the clouds.

Your expressions are poetry in motion. The way your face changes when you think about something you love. The way you unconsciously move. Every tiny gesture is perfection to me.

But what truly makes you beautiful is who you are inside. Your kindness. Your compassion. The way you care about others. Your strength. Your vulnerability. All of it combines into the most beautiful person I've ever seen.

You're not just physically beautiful—you're beautiful in every way that matters. And I'm the luckiest person alive to get to call you mine.

You take my breath away,
Forever admiring you 🤍`,
  },
  4: {
    title: 'Moments With You',
    subtitle: 'Treasured Memories',
    image: '/letter-4-moments.jpg',
    fullImage: '/letter-4-new.png',
    content: `My beloved,

Every moment with you is a treasure I collect in my heart.

I cherish the simple things—the way you laugh without holding back, the way you grab my hand when we walk together, the way you look at me like I'm the only person in the world.

Our quiet moments are the ones I hold closest. Late nights talking about everything and nothing. Morning cuddles where the world hasn't woken up yet. Comfortable silences where we don't need words because our hearts understand each other.

I love the way you make me feel alive. With you, even ordinary moments become extraordinary. A walk becomes an adventure. Sitting on the couch becomes the best time of my day.

You bring out the best version of me. You make me laugh harder, love deeper, dream bigger. Every moment with you is a moment where I feel completely, utterly myself.

These are the moments I want to fill my entire life with. A thousand more mornings waking up to you. A thousand more laughs. A thousand more chances to show you how much you mean to me.

Grateful for every second,
Your forever companion 🌟`,
  },
  5: {
    title: 'Our Future Together',
    subtitle: 'Forever Dreams',
    image: '/letter-5-future.jpg',
    fullImage: '/letter-5-new.png',
    content: `My eternal love,

I see a future with you that takes my breath away.

I see us traveling to places we've only dreamed about, experiencing the world together, creating stories we'll tell for the rest of our lives. I see us growing old gracefully, still holding hands at seventy the way we do now.

I see us building a life filled with love, laughter, and peace. A home that feels like safety. A partnership where we support each other's dreams and celebrate each other's victories.

I see us through the seasons—the beautiful ones and the challenging ones. And through it all, I see us holding each other up, being each other's strength.

I see quiet moments together, adventurous moments together, passionate moments together. I see a love that doesn't fade but deepens with every passing year.

Most of all, I see a future where you never doubt how much you mean to me. Where you always know you're cherished, valued, and deeply, madly loved.

Our future is going to be beautiful because we're building it together.

Forever and always,
Your soulmate 🌹`,
  },
  6: {
    title: 'My Acceptance',
    subtitle: 'Yes, Forever Yes',
    image: '/letter-6-acceptance.jpg',
    fullImage: '/letter-6-new.png',
    content: `My one and only,

Yes. A thousand times, yes.

Yes to you. Yes to us. Yes to forever.

I accept all of you—your strengths and your vulnerabilities, your dreams and your fears. I accept the journey we're about to take, whatever it brings.

I accept the responsibility of holding your heart as carefully as I hold my own. I accept the privilege of being the one you trust most. I accept the honor of loving you for the rest of my life.

Yes to building a life with you. Yes to the adventures ahead. Yes to the quiet moments. Yes to the challenges we'll overcome together.

With you, I found my forever. You are my choice, today and every day after.

So here's my answer, written across my heart for all eternity:

YES. I choose you. I will always choose you.

Forever yours,
Your one and only 💙`,
  },
};

export default function LetterPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const letter = letterContent[id as keyof typeof letterContent];

  if (!letter) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Letter not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#AEE2FF]/10 via-white to-[#FFC7E3]/10 py-20 px-6 relative overflow-hidden">
      <FloatingHearts />

      {/* Back Button */}
      <div className="max-w-4xl mx-auto mb-8 animate-fade-in">
        <Link href="/?unlocked=true">
          <button className="px-6 py-2 bg-gradient-to-r from-[#FF8EBE] to-[#C19EFF] text-white rounded-full hover:shadow-lg transition-all duration-300 text-sm font-bold tracking-wide cursor-pointer">
            ← Back to Letters
          </button>
        </Link>
      </div>

      {/* Letter Container */}
      <div className="max-w-4xl mx-auto">
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#DCC6FF]/35">
          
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
          {/* Letter Content Container */}
          {(letter as any).fullImage ? (
            <div className="w-full">
              <img 
                src={(letter as any).fullImage} 
                alt={letter.title} 
                className="w-full h-auto"
              />
            </div>
          ) : (
            <>
              {/* Letter Header */}
              <div className="bg-gradient-to-r from-[#FF9ECA] to-[#C19EFF] px-12 py-16 text-center shadow-inner">
                <h1 
                  className="text-5xl font-extrabold text-white mb-4 drop-shadow-md"
                  style={{ fontFamily: 'var(--font-playfair-display)' }}
                >
                  {letter.title}
                </h1>
                <p className="text-white text-2xl font-bold drop-shadow-sm" style={{ fontFamily: 'var(--font-dancing-script)' }}>
                  {letter.subtitle}
                </p>
              </div>

              {/* Letter Content */}
              <div className="px-12 py-12">
                {/* Letter Image */}
                <div className="mb-12 rounded-xl overflow-hidden shadow-xl border-4 border-white">
                  <img
                    src={letter.image}
                    alt={letter.title}
                    className="w-full h-96 object-cover"
                  />
                </div>

                {/* Letter Text */}
                <div 
                  className="text-[#4A1A35] font-semibold leading-relaxed space-y-5 text-xl whitespace-pre-line text-justify"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {letter.content}
                </div>

                {/* Decorative Footer */}
                <div className="mt-12 pt-8 border-t-2 border-[#AEE2FF]/40 flex justify-center gap-4 select-none">
                  <span className="text-3xl text-[#81CAFF] drop-shadow-[0_0_4px_rgba(129,202,255,0.6)]">♥</span>
                  <span className="text-3xl text-white drop-shadow-[0_0_4px_rgba(0,0,0,0.1)]">♥</span>
                  <span className="text-3xl text-[#81CAFF] drop-shadow-[0_0_4px_rgba(129,202,255,0.6)]">♥</span>
                </div>
              </div>

              {/* Letter Bottom Seal */}
              <div className="bg-gradient-to-t from-[#FFC7E3]/15 to-transparent px-12 py-8 text-center">
                <p className="text-[#8B2652] text-base font-bold" style={{ fontFamily: 'var(--font-dancing-script)' }}>
                  Sealed with love 💌
                </p>
              </div>
            </>
          )}
        </div>

        {id === 6 && <FinalProposalSection />}

        {/* Navigation */}
        <div className="mt-12 flex justify-between items-center">
          {id > 1 ? (
            <Link href={`/letter/${id - 1}`}>
              <button className="px-6 py-2 bg-gradient-to-r from-[#81CAFF] to-[#C19EFF] text-white rounded-full hover:shadow-lg transition-all duration-300 font-bold cursor-pointer">
                ← Previous Letter
              </button>
            </Link>
          ) : (
            <div />
          )}

          {id < 6 ? (
            <Link href={`/letter/${id + 1}`}>
              <button className="px-6 py-2 bg-gradient-to-r from-[#FF8EBE] to-[#C19EFF] text-white rounded-full hover:shadow-lg transition-all duration-300 font-bold cursor-pointer">
                Next Letter →
              </button>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
