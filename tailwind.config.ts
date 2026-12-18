import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        purple: { 100: '#ebe8ff', 300: '#bcb2ff', 500: '#8123ff', 800: '#572798', 950: '#330269' },
        green: { 100: '#d6ffeb', 300: '#80edba', 500: '#02d170', 800: '#077442', 950: '#00361f' },
        beige: { 50: '#f6f6f3', 200: '#eeeee8', 300: '#d8d9ce', 400: '#acad99' },
        cyan: { 100: '#dff4ff', 300: '#7ddeff', 400: '#52bbe2', 700: '#0076a5', 950: '#06344b' },
        amber: { 100: '#ffedd3', 300: '#ffb387', 400: '#fe7539', 600: '#ff5d00', 950: '#461404' },
        ink: { DEFAULT: '#000000', 500: '#727272', 600: '#52525b', 700: '#3f3f46', 900: '#191919' },
        line: '#e4e4e7',
      },
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', 'Arial', 'sans-serif'],
        display: ['"Archivo Variable"', 'Arial', 'sans-serif'],
      },
      borderRadius: { '4xl': '2rem' },
      maxWidth: { page: '1392px' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        fadeUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: { marquee: 'marquee 40s linear infinite', fadeUp: 'fadeUp .5s ease both' },
    },
  },
  plugins: [],
};
export default config;
