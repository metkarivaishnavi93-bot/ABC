import { useState } from 'react';
import { Music, Star, Heart, Sparkles, Gift, Camera, Smile } from 'lucide-react';

interface Memory {
  icon: typeof Music;
  front: string;
  back: string;
  color: string;
}

const MEMORIES: Memory[] = [
  {
    icon: Camera,
    front: 'That One Photo',
    back: 'The picture where you were mid-laugh and it became my wallpaper for a year. Pure joy, captured.',
    color: '#ff2d95',
  },
  {
    icon: Smile,
    front: 'Inside Jokes',
    back: 'We have a language only we understand. One look and we are already laughing on the floor.',
    color: '#b537f2',
  },
  {
    icon: Star,
    front: 'Your Dreams',
    back: 'I have watched you chase them fearlessly. You are going to do incredible things, Sejal.',
    color: '#00f0ff',
  },
  {
    icon: Heart,
    front: 'Late Night Talks',
    back: '3 AM conversations that fixed my worst days. You always knew exactly what to say.',
    color: '#aaff00',
  },
  {
    icon: Sparkles,
    front: 'Your Energy',
    back: 'You walk into a room and it gets brighter. That is not a metaphor — it is literally you.',
    color: '#ffe600',
  },
  {
    icon: Gift,
    front: 'Every Birthday',
    back: 'Each year I get to celebrate you is a gift to me. Here is to many, many more.',
    color: '#ff7b00',
  },
];

export function MemoryCards() {
  const [flipped, setFlipped] = useState<number[]>([]);

  const toggle = (i: number) => {
    setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {MEMORIES.map((m, i) => {
        const Icon = m.icon;
        const isFlipped = flipped.includes(i);
        return (
          <div
            key={i}
            className={`flip-card ${isFlipped ? 'flipped' : ''} cursor-pointer`}
            style={{ height: 220 }}
            onClick={() => toggle(i)}
          >
            <div className="flip-card-inner">
              <div
                className="flip-card-front glass-card"
                style={{ background: `linear-gradient(135deg, ${m.color}22, rgba(255,255,255,0.04))` }}
              >
                <Icon size={40} style={{ color: m.color, filter: `drop-shadow(0 0 8px ${m.color})` }} />
                <p className="font-display text-xl mt-3 text-white">{m.front}</p>
                <p className="text-xs text-white/50 mt-2">Tap to reveal</p>
              </div>
              <div
                className="flip-card-back glass-card"
                style={{ background: `linear-gradient(135deg, ${m.color}33, rgba(0,0,0,0.3))` }}
              >
                <p className="font-hand text-2xl text-white leading-snug text-center">{m.back}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
