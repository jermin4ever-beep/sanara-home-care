/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Lato"', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        // Keep heading scale at medium/semibold only (no 800/900)
        medium: '500',
        semibold: '600',
      },
      colors: {
        canvas: '#FAFAFB',
        white: '#FFFFFF',
        navy: '#082447',
        crimson: {
          DEFAULT: '#C41E3A',
          hover: '#A3162E',
          accent: '#B91C1C',
        },
        mist: '#F3F4F6',
        slate: '#334155',
        ink: '#082447',
        'border-cool': 'rgba(8, 36, 71, 0.12)',
        // Legacy aliases mapped to new palette
        sapphire: '#082447',
        cyan: '#C41E3A',
        emerald: '#C41E3A',
        lime: '#C41E3A',
        mint: '#FAFAFB',
      },
      boxShadow: {
        soft: '0 12px 40px rgba(8, 36, 71, 0.08)',
        float: '0 16px 40px rgba(8, 36, 71, 0.14)',
      },
    },
  },
  plugins: [],
}
