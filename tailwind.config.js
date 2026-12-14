/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#F7F8FA',
        surface: '#FFFFFF',
        ink: '#0F172A',
        muted: '#475569',
        cobalt: '#1D4ED8',
        hairline: '#E2E8F0',
      },
    },
  },
  plugins: [],
}