import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './utils/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: 'hsl(var(--accent) / <alpha-value>)',
        'accent-secondary': 'hsl(var(--accent-secondary) / <alpha-value>)',
        background: 'hsl(var(--background) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        surface: 'hsl(var(--surface) / <alpha-value>)',
        muted: 'hsl(var(--muted) / <alpha-value>)'
      },
      fontFamily: {
        decorative: ['var(--font-decorative)', 'serif'],
        body: ['var(--font-body)', 'sans-serif']
      },
      keyframes: {
        portalPulse: {
          '0%, 100%': { transform: 'scale(1)', filter: 'brightness(1)' },
          '50%': { transform: 'scale(1.03)', filter: 'brightness(1.2)' }
        },
        mist: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(40px)' }
        }
      },
      animation: {
        portalPulse: 'portalPulse 3s ease-in-out infinite',
        mist: 'mist 12s linear infinite alternate'
      }
    },
  },
  plugins: [],
} satisfies Config


