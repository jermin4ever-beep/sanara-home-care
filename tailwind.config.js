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
        canvas: '#F8FAFC',
        mist: '#F0F7FF',
        mint: '#F2FBF4',
        sapphire: '#03396C',
        cyan: '#00B4D8',
        emerald: '#3DAE2B',
        lime: '#70E000',
        slate: '#334155',
        ink: '#0F172A',
        'border-cool': 'rgba(3,57,108,0.12)',
      },
      boxShadow: {
        soft: '0 12px 40px rgba(15, 23, 42, 0.08)',
        float: '0 16px 40px rgba(3, 57, 108, 0.14)',
      },
    },
  },
  plugins: [],
}
