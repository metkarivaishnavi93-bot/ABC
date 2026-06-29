/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Pacifico', 'cursive'],
        body: ['Outfit', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      colors: {
        neon: {
          pink: '#ff2d95',
          purple: '#b537f2',
          cyan: '#00f0ff',
          lime: '#aaff00',
          yellow: '#ffe600',
          orange: '#ff7b00',
        },
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-mid': 'float 4s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'gradient-x': 'gradientX 6s ease infinite',
        'wiggle': 'wiggle 1.2s ease-in-out infinite',
        'rise': 'rise 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-22px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,45,149,0.6), 0 0 40px rgba(181,55,242,0.4)' },
          '50%': { boxShadow: '0 0 40px rgba(255,45,149,0.9), 0 0 80px rgba(181,55,242,0.7)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        rise: {
          '0%': { transform: 'translateY(0)', opacity: '0.9' },
          '100%': { transform: 'translateY(-110vh)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
