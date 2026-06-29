import { useEffect, useState } from 'react';
import { Sparkles, Heart, Gift, Cake, MessageCircleHeart, Images, Clock, ArrowDown } from 'lucide-react';
import { GlitterCursor } from './components/GlitterCursor';
import { Balloons, Confetti, FloatingHearts } from './components/Decorations';
import { Fireworks } from './components/Fireworks';
import { Typewriter } from './components/Typewriter';
import { BirthdayCake } from './components/BirthdayCake';
import { GiftBox } from './components/GiftBox';
import { MemoryCards } from './components/MemoryCards';
import { AgeCounter } from './components/AgeCounter';
import { InteractiveBalloons } from './components/InteractiveBalloons';
import { Compliments } from './components/Compliments';
import { BirthdayMusic } from './components/BirthdayMusic';

const HEARTFELT =
  "Sejal, from the day we became friends, you turned ordinary days into stories worth telling. You showed up for me when the world went quiet, and you stayed when it got loud. You are the kind of person who makes people believe in good things again. Today the whole universe is celebrating you — and I am the luckiest, because I get to call you my best friend.";

function Section({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: typeof Heart;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative z-20 py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-3 mb-3">
          <Icon size={28} className="text-neon-pink" style={{ filter: 'drop-shadow(0 0 8px #ff2d95)' }} />
          <h2 className="font-display text-3xl sm:text-5xl neon-text">{title}</h2>
          <Icon size={28} className="text-neon-cyan" style={{ filter: 'drop-shadow(0 0 8px #00f0ff)' }} />
        </div>
      </div>
      {children}
    </section>
  );
}

export default function App() {
  const [revealed, setRevealed] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    if (revealed) {
      const t = setTimeout(() => setShowScroll(true), 1000);
      return () => clearTimeout(t);
    }
  }, [revealed]);

  const handleSurprise = () => {
    setRevealed(true);
    setTimeout(() => {
      document.getElementById('message')?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <GlitterCursor />
      <BirthdayMusic play={revealed} />

      {/* Animated background blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="blob" style={{ width: 500, height: 500, background: '#ff2d95', top: '-10%', left: '-10%' }} />
        <div className="blob" style={{ width: 600, height: 600, background: '#b537f2', top: '40%', right: '-15%', animationDelay: '4s' }} />
        <div className="blob" style={{ width: 450, height: 450, background: '#00f0ff', bottom: '-10%', left: '30%', animationDelay: '8s' }} />
      </div>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 z-20">
        <Balloons />
        <Confetti />
        <FloatingHearts />
        <Fireworks />

        <div className="text-center relative z-30">
          {/* Sejal's photo */}
          <div className="flex justify-center mb-8 reveal">
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-2xl opacity-60" style={{ background: 'linear-gradient(135deg, #ff2d95, #b537f2, #00f0ff)', transform: 'scale(1.15)' }} />
              <img
                src="/image.png"
                alt="Sejal"
                className="relative w-40 h-40 sm:w-56 sm:h-56 rounded-full object-cover object-top border-4 border-white/30 shadow-2xl"
                style={{ boxShadow: '0 0 40px #ff2d9580, 0 0 80px #b537f240' }}
              />
            </div>
          </div>

          <p className="font-hand text-2xl sm:text-3xl text-neon-cyan mb-2 reveal" style={{ textShadow: '0 0 12px #00f0ff' }}>
            The world got a little brighter on
          </p>
          <p className="font-body text-white/70 mb-6 reveal">07 September 2006</p>

          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl neon-text leading-tight mb-4 reveal">
            Happy Birthday
          </h1>
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl neon-text leading-tight mb-8 reveal">
            Sejal 🎉
          </h1>

          {!revealed ? (
            <button
              onClick={handleSurprise}
              className="surprise-btn animate-pulse-glow px-10 py-5 rounded-full font-body font-bold text-lg sm:text-xl text-white"
              style={{
                background: 'linear-gradient(90deg, #ff2d95, #b537f2, #00f0ff)',
                backgroundSize: '200% 100%',
                animation: 'gradientX 3s ease infinite, pulseGlow 2s ease-in-out infinite',
              }}
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles size={22} />
                Open Your Surprise
              </span>
            </button>
          ) : (
            <p className="font-hand text-2xl text-neon-lime reveal" style={{ textShadow: '0 0 12px #aaff00' }}>
              Let the celebration begin! ✨
            </p>
          )}

          {showScroll && (
            <div className="mt-12 animate-bounce">
              <ArrowDown size={32} className="text-white/60 mx-auto" />
            </div>
          )}
        </div>
      </section>

      {/* Revealed content */}
      {revealed && (
        <div className="relative z-20">
          {/* Heartfelt message */}
          <Section id="message" icon={MessageCircleHeart} title="A Message From The Heart">
            <div className="glass-card p-8 sm:p-12 max-w-3xl mx-auto">
              <p className="font-body text-lg sm:text-2xl leading-relaxed text-white/90">
                <Typewriter text={HEARTFELT} speed={35} />
              </p>
            </div>
          </Section>

          {/* Funny compliments */}
          <Section id="compliments" icon={Sparkles} title="Compliments, On The House">
            <Compliments />
          </Section>

          {/* Interactive balloons */}
          <Section id="balloons" icon={Heart} title="Pop The Balloons">
            <InteractiveBalloons />
          </Section>

          {/* Birthday cake */}
          <Section id="cake" icon={Cake} title="Make A Wish">
            <BirthdayCake />
          </Section>

          {/* Surprise gift */}
          <Section id="gift" icon={Gift} title="A Little Something For You">
            <GiftBox />
          </Section>

          {/* Memory cards */}
          <Section id="memories" icon={Images} title="Little Memories">
            <MemoryCards />
          </Section>

          {/* Age counter */}
          <Section id="age" icon={Clock} title="Time You Have Been Amazing">
            <AgeCounter />
          </Section>

          {/* Emotional closing */}
          <section className="relative z-20 py-24 px-6">
            <div className="glass-card p-10 sm:p-16 max-w-3xl mx-auto text-center">
              <Heart size={48} className="mx-auto mb-6 text-neon-pink animate-pulse" style={{ filter: 'drop-shadow(0 0 16px #ff2d95)' }} />
              <p className="font-display text-3xl sm:text-5xl neon-text leading-tight mb-6">
                You'll always be my best friend.
              </p>
              <p className="font-hand text-3xl sm:text-4xl text-white leading-snug">
                Happy Birthday, Sejal! ❤️
              </p>
              <div className="mt-8 flex justify-center gap-2">
                {['#ff2d95', '#b537f2', '#00f0ff', '#aaff00', '#ffe600'].map((c, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full animate-pulse"
                    style={{ background: c, boxShadow: `0 0 10px ${c}`, animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
            </div>
            <p className="text-center text-white/40 text-sm mt-10 font-hand text-xl">
              Made with love, just for you.
            </p>
          </section>

          {/* Greetings from Vaishnavi */}
          <section className="relative z-20 py-20 px-6">
            <div className="max-w-md mx-auto text-center">
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 rounded-3xl blur-2xl opacity-60" style={{ background: 'linear-gradient(135deg, #ff2d95, #b537f2, #00f0ff)', transform: 'scale(1.1)' }} />
                <img
                  src="/image copy.png"
                  alt="Greetings from Vaishnavi"
                  className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl object-cover border-4 border-white/30 shadow-2xl"
                  style={{ boxShadow: '0 0 40px #b537f280, 0 0 80px #00f0ff40' }}
                />
              </div>
              <p className="font-hand text-3xl sm:text-4xl text-neon-cyan mb-2" style={{ textShadow: '0 0 12px #00f0ff' }}>
                Greetings from
              </p>
              <p className="font-display text-4xl sm:text-5xl neon-text">
                Vaishnavi
              </p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
