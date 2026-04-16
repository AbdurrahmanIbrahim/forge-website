/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0B0D',
        surface: '#141418',
        primary: '#F5F1EA',
        muted: '#8A8690',
        accent: '#FF4A1C',
        'accent-dark': '#7A2E1F',
        border: '#1F1F24',
      },
      fontFamily: {
        display: ['"Inter Tight"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
