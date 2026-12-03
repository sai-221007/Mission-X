/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'mx-bg-deep': '#060911',
        'mx-bg-base': '#0a0f1d',
        'mx-bg-surface': '#10172a',
        'mx-bg-surface-hover': '#18223c',
        'mx-bg-elevated': '#1e2946',
        'mx-gold': '#ffb800',
        'mx-mint': '#00f5d4',
        'mx-amber': '#ff9e00',
        'mx-topaz': '#00e5ff',
        'mx-coral': '#ff3366',
        'mx-violet': '#a855f7',
        'mx-lime': '#00ff88',
        'mx-cyan': '#00f0ff',
      },
      fontFamily: {
        display: ['Orbitron', 'Space Grotesk', 'sans-serif'],
        interface: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-gold': '0 0 20px rgba(255, 184, 0, 0.4)',
        'glow-mint': '0 0 20px rgba(0, 245, 212, 0.4)',
        'glow-cyan': '0 0 20px rgba(0, 229, 255, 0.35)',
        'glow-violet': '0 0 20px rgba(168, 85, 247, 0.35)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spinSlow 20s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
