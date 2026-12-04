import type { Config } from 'tailwindcss'

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-jost)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-cormorant)', 'Georgia', 'serif']
      },
      fontSize: {
        h: [
          'clamp(2.5rem, 4.2vw, 4rem)',
          { lineHeight: '1.04', letterSpacing: '-0.01em' }
        ],
        display: [
          'clamp(3rem, 11vw, 10rem)',
          { lineHeight: '0.8', letterSpacing: '-0.04em' }
        ]
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: '#1D271D',
          light: '#3E472D',
          dark: '#0F170F'
        },

        secondary: {
          DEFAULT: '#F6F6F6',
          dark: '#E6E6E6',
          light: '#F9F9F9',
          warm: '#F6F4EE'
        },

        accent: {
          DEFAULT: '#808D65',
          light: '#B8C99E',
          dark: '#616E47',
          deep: '#3E472D'
        },

        gold: {
          100: '#FFF2C4',
          300: '#FAD471'
        },

        success: '#4A6D4A',
        error: '#A3352B',
        warning: '#C98A3E',
        info: '#6F8AA3',

        neutral: {
          50: '#F9F9F9',
          100: '#F6F6F6',
          200: '#F2F2F2',
          300: '#E6E6E6',
          400: '#C5C5C5',
          500: '#AAAAAA',
          600: '#7D7D7D',
          700: '#575757',
          800: '#333331',
          900: '#1D271D'
        }
      }
    }
  },
  plugins: []
} satisfies Config
