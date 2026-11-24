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
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        charcoal: '#26313F',
        canvas: '#F9F8F6',
        blush: {
          DEFAULT: '#E29D92',
          hover: '#D48A7E',
        },
        peach: '#F6DFCE',
        apricot: '#F2B66D',
        mist: '#EAEFF5',
        slate: '#4A5563',
        ink: '#26313F',
        'border-cool': 'rgba(38, 49, 63, 0.12)',
      },
      boxShadow: {
        soft: '0 12px 40px rgba(38, 49, 63, 0.08)',
        float: '0 18px 48px rgba(38, 49, 63, 0.16)',
      },
    },
  },
  plugins: [],
}
