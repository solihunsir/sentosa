/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060E18',
          900: '#0A2947',
          800: '#0E3257',
          700: '#143D68',
          600: '#1C5082',
        },
        cream: {
          DEFAULT: '#F3E4C9',
          50: '#FDFAF5',
          100: '#F7EFE0',
          200: '#F3E4C9',
          300: '#E5D2B0',
        },
        sage: {
          DEFAULT: '#D3D4C0',
          100: '#EAEBE0',
          200: '#D3D4C0',
          300: '#B8BAA3',
          400: '#8E9080',
        },
        electric: {
          DEFAULT: '#2196F3',
          light: '#64B5F6',
          dark: '#1565C0',
        },
        ink: {
          DEFAULT: '#1A2332',
          light: '#2D3E52',
          muted: '#6B7D90',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'xs': ['0.7rem', { lineHeight: '1.4' }],
        'sm': ['0.8125rem', { lineHeight: '1.5' }],
        'base': ['0.9375rem', { lineHeight: '1.6' }],
        'lg': ['1.0625rem', { lineHeight: '1.5' }],
        'xl': ['1.1875rem', { lineHeight: '1.4' }],
        '2xl': ['1.375rem', { lineHeight: '1.3' }],
        '3xl': ['1.625rem', { lineHeight: '1.25' }],
        '4xl': ['2rem', { lineHeight: '1.2' }],
        '5xl': ['2.5rem', { lineHeight: '1.15' }],
        '6xl': ['3rem', { lineHeight: '1.1' }],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      letterSpacing: {
        'tightest': '-0.035em',
        'tighter': '-0.025em',
        'tight': '-0.015em',
        'wide': '0.06em',
        'wider': '0.1em',
        'widest': '0.16em',
      }
    },
  },
  plugins: [],
}
