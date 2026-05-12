import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans:  ['var(--font-outfit)', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          bg:       '#0a0a12',
          surface:  '#12121e',
          surface2: '#16162a',
          border:   '#1e1e2e',
          border2:  '#2a2a3e',
          gold:     '#c8a951',
          cream:    '#f0ebe0',
          muted:    '#7a7a9a',
          success:  '#4a9a7a',
          danger:   '#c84a4a',
        },
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(7px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease forwards',
        'spin':    'spin 0.75s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
