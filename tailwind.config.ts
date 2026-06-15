import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif']
      },
      colors: {
        bg: {
          primary: '#080c14',
          secondary: '#0d1320',
          tertiary: '#111827',
          surface: '#141c2b',
          surface2: '#1e2a3d',
          surface3: '#243044'
        },
        accent: {
          blue: '#3b82f6',
          indigo: '#6366f1',
          cyan: '#06b6d4',
          pink: '#ec4899'
        },
        border: {
          subtle: 'rgba(255,255,255,0.06)',
          DEFAULT: 'rgba(255,255,255,0.09)',
          strong: 'rgba(255,255,255,0.16)'
        }
      },
      backgroundImage: {
        'grad-blue': 'linear-gradient(135deg, #3b82f6, #6366f1)',
        'grad-cyan': 'linear-gradient(135deg, #06b6d4, #3b82f6)',
        'grad-pink': 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        'grad-hero': 'linear-gradient(135deg, #0f172a, #1e1b4b, #0f172a)'
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' }
        },
        'vibe': {
          '0%': { transform: 'scaleY(0.3)' },
          '100%': { transform: 'scaleY(1)' }
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        }
      },
      animation: {
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
        'vibe': 'vibe 0.8s ease-in-out infinite alternate',
        'fade-in-up': 'fade-in-up 0.3s ease forwards',
        'slide-up': 'slide-up 0.3s ease forwards',
        shimmer: 'shimmer 2s infinite linear'
      }
    }
  },
  plugins: []
}

export default config
