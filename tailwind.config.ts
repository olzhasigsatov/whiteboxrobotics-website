import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        black: '#000000',
        accent: '#2563EB',
        text: {
          DEFAULT: '#0A0A0A',
          light: '#6B6B6B',
        },
        surface: '#F5F5F5',
        border: '#E5E5E5',
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        body: ['17px', { lineHeight: '1.7' }],
      },
      maxWidth: {
        content: '1200px',
      },
      letterSpacing: {
        widest: '0.15em',
      },
    },
  },
  plugins: [],
}

export default config
