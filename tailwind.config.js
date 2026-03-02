/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        taobao: { DEFAULT: '#FF5200', light: '#FF7733', dark: '#E04800' }
      }
    }
  },
  plugins: [],
}
