import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1a1008',
        vermilion: '#C0392B',
        'deep-red': '#8B1A1A',
        gold: '#C9A84C',
        parchment: '#F5EDD6',
        rice: '#FAF7EF',
        brushgray: '#6B6560',
        jade: '#4A7C59',
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Noto Serif"', 'serif'],
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'flip-in': 'flipIn 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        flipIn: {
          '0%': { transform: 'rotateX(-90deg)', opacity: '0' },
          '100%': { transform: 'rotateX(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
