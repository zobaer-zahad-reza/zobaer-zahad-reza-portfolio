/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { bg: 'var(--bg)', ink: 'var(--ink)', mute: 'var(--mute)', card: 'var(--card)', line: 'var(--line)', brand: 'var(--brand)', pop: 'var(--pop)', red: 'var(--red)' },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
