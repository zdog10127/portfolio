/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        p5: {
          black: '#0a0908',
          ink: '#141210',
          panel: '#1a1715',
          red: '#e0111a',
          'red-dark': '#a10c13',
          'red-bright': '#ff1f2e',
          white: '#f5f2ea',
          cream: '#ece6d6',
          gray: '#8a8378',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        accent: ['"Barlow Condensed"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'halftone': 'radial-gradient(circle, rgba(224,17,26,0.35) 1px, transparent 1px)',
        'noise-grid': 'linear-gradient(rgba(245,242,234,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,242,234,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'halftone-sm': '10px 10px',
        'grid-lg': '48px 48px',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'slash-in': 'slashIn 0.6s cubic-bezier(0.65,0,0.35,1) forwards',
        'glitch': 'glitch 0.35s steps(2, end) infinite',
        'marquee': 'marquee 22s linear infinite',
        'flicker': 'flicker 3.2s linear infinite',
      },
      keyframes: {
        slashIn: {
          '0%': { transform: 'scaleX(0)', opacity: '0' },
          '100%': { transform: 'scaleX(1)', opacity: '1' },
        },
        glitch: {
          '0%': { clipPath: 'inset(0 0 0 0)', transform: 'translate(0,0)' },
          '20%': { clipPath: 'inset(20% 0 60% 0)', transform: 'translate(-2px,1px)' },
          '40%': { clipPath: 'inset(60% 0 10% 0)', transform: 'translate(2px,-1px)' },
          '60%': { clipPath: 'inset(10% 0 70% 0)', transform: 'translate(-1px,0)' },
          '80%': { clipPath: 'inset(75% 0 5% 0)', transform: 'translate(1px,1px)' },
          '100%': { clipPath: 'inset(0 0 0 0)', transform: 'translate(0,0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: '1' },
          '20%, 22%, 24%, 55%': { opacity: '0.6' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      clipPath: {
        slash: 'polygon(4% 0, 100% 0, 96% 100%, 0 100%)',
      },
    },
  },
  plugins: [],
}
