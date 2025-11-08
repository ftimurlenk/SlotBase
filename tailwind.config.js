export default {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        neon: { pink:"#ff2dac", blue:"#5bf3ff", purple:"#b76cff" }
      },
      boxShadow: { glow: "0 0 20px rgba(255,45,172,0.4), 0 0 40px rgba(91,243,255,0.25)" },
      fontFamily: { sans: ['Inter','ui-sans-serif','system-ui'] }
    }
  },
  plugins: []
}
