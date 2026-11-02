/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#FAF8F5',
        surface: '#F3EFE6',
        card: '#FDFBF7',
        'border-warm': '#E6E1D6',
        ink: '#1E2622',
        'slate-warm': '#4A5550',
        sage: '#2E5A44',
        'sage-dark': '#234635',
        terracotta: '#C87D55',
      },
    },
  },
  plugins: [],
}
