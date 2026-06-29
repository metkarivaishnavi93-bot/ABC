import { useEffect, useRef } from 'react';

export function GlitterCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailId = useRef(0);

  useEffect(() => {
    const colors = ['#ff2d95', '#b537f2', '#00f0ff', '#aaff00', '#ffe600', '#ff7b00'];
    let lastX = 0;
    let lastY = 0;

    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.sqrt(dx * dx + dy * dy) > 12) {
        const trail = document.createElement('div');
        trail.className = 'glitter-trail';
        trail.style.left = `${e.clientX}px`;
        trail.style.top = `${e.clientY}px`;
        const color = colors[trailId.current % colors.length];
        trail.style.background = `radial-gradient(circle, ${color}, transparent)`;
        trail.style.boxShadow = `0 0 8px ${color}`;
        document.body.appendChild(trail);
        trailId.current++;
        setTimeout(() => trail.remove(), 800);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return <div ref={cursorRef} className="glitter-cursor" />;
}
