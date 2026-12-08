/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        eco: {
          primary: '#087A55',
          dark: '#064E3B',
          secondary: '#16A36A',
          bg: '#F7F9F6',
          surface: '#FFFFFF',
          text: '#17231E',
          muted: '#69766F',
          border: '#E5EBE6',
          accent: '#DDF3E7',
        },
      },
    },
  },
  plugins: [],
}
