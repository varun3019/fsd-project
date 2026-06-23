/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        redbus: { DEFAULT: '#d84e55', dark: '#d63941', light: '#fcfcfc' },
        ink: { DEFAULT: '#1d1d1d', soft: 'rgba(29,29,29,0.64)', mid: '#6f6f6f' },
        link: { DEFAULT: '#4040f2' },
        footer: { DEFAULT: '#f2f2f8', border: 'rgba(0,17,102,0.1)' },
        border: { DEFAULT: '#e5e5e5', light: '#e0e0e0' },
        nav: { DEFAULT: '#3e3e52' },
      },
      fontFamily: { inter: ['Inter', 'sans-serif'] },
      maxWidth: { content: '1280px' },
      borderRadius: { pill: '999px', card: '1rem' },
      boxShadow: { card: '0 2px 10px rgba(0,0,0,.08)' },
      keyframes: {
        riseIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: { 'rise-in': 'riseIn 0.45s cubic-bezier(.16,1,.3,1) both' },
    },
  },
  plugins: [],
}
