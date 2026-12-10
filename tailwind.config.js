/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,html}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Satoshi', 'Manrope', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        obsidian: '#08080A',
        charcoal: '#111114',
        paper: '#F5F5F2',
        limeaccent: '#C8FF00',
        ember: '#F5501C',
      },
      opacity: {
        '92': '0.92',
        '94': '0.94',
      }
    }
  },
  plugins: []
};
