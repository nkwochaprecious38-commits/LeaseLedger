import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#22281e',
        forest: { 950: '#021712', 900: '#021f18', 800: '#06352a', 700: '#0b5e4a', 600: '#12755d' },
        sage: { 50: '#f4f7f3', 100: '#e9eee7', 200: '#dde6da', 300: '#c9d6c4', 400: '#a5b99f', 500: '#72836d' },
        lime: { cta: '#9bf58a', tag: '#d9f56f' },
        emerald: { brand: '#2aa876' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'ui-serif', 'Georgia', 'serif'],
      },
      maxWidth: { page: '1280px' },
      borderRadius: { card: '12px' },
    },
  },
  plugins: [],
};
export default config;
