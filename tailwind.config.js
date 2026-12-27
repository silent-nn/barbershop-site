/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0908',
          900: '#121009',
          850: '#181510',
          800: '#1f1b13',
          700: '#2c2519',
          600: '#3d3423',
          500: '#524630',
          400: '#6b5d42',
        },
        gold: {
          50: '#fbf7ea',
          100: '#f5ecd0',
          200: '#ead9a6',
          300: '#dcc078',
          400: '#cba950',
          500: '#b8923c',
          600: '#9c7830',
          700: '#7d5f27',
          800: '#5e4820',
          900: '#3d2f16',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        shimmer: 'shimmer 3.5s linear infinite',
      },
    },
  },
  plugins: [],
};
