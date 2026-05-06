/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#0a0a0f",
          card: "#0d0d1a",
          border: "#1a1a2e",
          neon: "#00f5ff",
          purple: "#bf00ff",
          pink: "#ff0080",
          yellow: "#f5c518",
        },
      },
      boxShadow: {
        neon: "0 0 8px #00f5ff, 0 0 20px #00f5ff40",
        "neon-purple": "0 0 8px #bf00ff, 0 0 20px #bf00ff40",
        "neon-pink": "0 0 8px #ff0080, 0 0 20px #ff008040",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.5s ease-out forwards",
        "neon-pulse": "neonPulse 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "scan": "scan 4s linear infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        neonPulse: {
          "0%, 100%": { boxShadow: "0 0 5px #00f5ff, 0 0 10px #00f5ff40" },
          "50%": { boxShadow: "0 0 15px #00f5ff, 0 0 40px #00f5ff60" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
    },
  },
  plugins: [],
};
