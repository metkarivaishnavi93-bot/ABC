import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// "Happy Birthday" melody notes (Hz)
const NOTES: [number, number][] = [
  // [frequency, duration in beats]
  [262, 0.75], [262, 0.25], [294, 1], [262, 1], [349, 1], [330, 2],
  [262, 0.75], [262, 0.25], [294, 1], [262, 1], [392, 1], [349, 2],
  [262, 0.75], [262, 0.25], [523, 1], [440, 1], [349, 1], [330, 1], [294, 2],
  [466, 0.75], [466, 0.25], [440, 1], [349, 1], [392, 1], [349, 2],
];

const BEAT = 0.42;

export function BirthdayMusic({ play }: { play: boolean }) {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [muted, setMuted] = useState(false);
  const playingRef = useRef(false);

  useEffect(() => {
    if (!play) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    const loop = () => {
      if (!playingRef.current || muted) {
        if (playingRef.current) setTimeout(loop, 800);
        return;
      }
      let t = ctx.currentTime;
      NOTES.forEach(([freq, dur]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.18, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur * BEAT);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur * BEAT);
        t += dur * BEAT;
      });
      const totalMs = NOTES.reduce((s, [, d]) => s + d * BEAT, 0) * 1000;
      setTimeout(loop, totalMs + 600);
    };

    playingRef.current = true;
    loop();
    return () => {
      playingRef.current = false;
    };
  }, [play, muted]);

  if (!play) return null;

  return (
    <button
      onClick={() => setMuted((m) => !m)}
      className="fixed top-5 right-5 z-50 glass p-3 rounded-full hover:scale-110 transition-transform"
      aria-label={muted ? 'Unmute music' : 'Mute music'}
    >
      {muted ? <VolumeX size={22} className="text-white/60" /> : <Volume2 size={22} className="text-neon-cyan" style={{ filter: 'drop-shadow(0 0 6px #00f0ff)' }} />}
    </button>
  );
}
