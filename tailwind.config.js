/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        zoomIn: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.2)" },
          "100%": { transform: "scale(1)" },
        },

        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-5px)" },
          "75%": { transform: "translateX(5px)" },
        },
        pulse: {
          "100%": { boxShadow: "0 0 0 45px rgba(193,244,246,0)" },
        },
      },

      animation: {
        zoomIn: "zoomIn 3s ease-in-out infinite",
        shake: "shake 2s ease-in-out infinite",
        pulse: "pulse 1.2s cubic-bezier(0.8, 0, 0, 1) infinite",
        "spin-slow": "spin 2s linear infinite",
      },

      boxShadow: {
        pulse: "0px 0px 0px 0px rgba(193, 244, 246, 0.698)",
      },
      fontFamily: {
        head: ["Poppins", "sans-serif"],
        body: ["Roboto", "sans-serif"],
      },
      colors: {
        primaryOne: ["#1E3A8A"],
        primaryTwo: ["#10B981"],
        secondaryOne: ["#374151"],
        secondaryTwo: ["#F9FAFB"],
        accentOne: ["#2DD4BF"],
        accentTwo: ["#F97316"],
      },
    },
  },
  plugins: [],
};
