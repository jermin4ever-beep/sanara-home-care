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
        card: 'rgba(255,255,255,0.72)',
        'border-cool': 'rgba(3,57,108,0.12)',
      },
      backgroundImage: {
        'mesh-hero':
          'radial-gradient(ellipse 80% 60% at 10% 20%, rgba(0,180,216,0.18), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 10%, rgba(61,174,43,0.16), transparent 50%), radial-gradient(ellipse 60% 40% at 70% 80%, rgba(3,57,108,0.10), transparent 45%)',
        'cta-gradient': 'linear-gradient(135deg, #03396C 0%, #00B4D8 55%, #3DAE2B 100%)',
        'text-gradient': 'linear-gradient(120deg, #03396C 0%, #00B4D8 45%, #3DAE2B 100%)',
        'banner-gradient': 'linear-gradient(90deg, #03396C 0%, #02518f 50%, #0277a3 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(3, 57, 108, 0.08), inset 0 1px 0 rgba(255,255,255,0.65)',
        glow: '0 0 60px rgba(0, 180, 216, 0.28), 0 0 40px rgba(61, 174, 43, 0.18)',
        soft: '0 12px 40px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
}
