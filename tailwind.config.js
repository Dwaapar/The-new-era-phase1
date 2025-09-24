/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: "#0B0F17",    // background (near-black, charcoal)
        slate: "#141B2D",  // panels
        indigo: "#3D4CE1", // primary
        violet: "#7C3AED", // gradient partner
        emerald: "#10B981",// success accent
        gold: "#F3C969",   // micro accent
        mist: "#A6B0CF",   // muted text
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,58,237,.25), 0 10px 30px rgba(61,76,225,.25)",
        card: "0 8px 24px rgba(0,0,0,.25)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};