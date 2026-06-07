/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy:    '#0A2342',
        emerald: { DEFAULT: '#059669', 400: '#34d399', 600: '#047857' },
      },
    },
  },
  plugins: [],
}
