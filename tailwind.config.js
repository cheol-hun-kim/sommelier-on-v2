/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Pretendard',
          'Plus Jakarta Sans',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'sans-serif',
        ],
        serif: ['Noto Serif KR', 'Georgia', 'serif'],
        display: ['Plus Jakarta Sans', 'Pretendard', 'sans-serif'],
      },
      colors: {
        burgundy: {
          DEFAULT: '#6B1D2F',
          hover: '#561524',
          tint: '#F5EBEF',
          'dark-tint': '#2E181F',
        },
      },
    },
  },
  plugins: [],
};
