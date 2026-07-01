import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        purple: {
          primary: "#4A2A84",
          dark: "#2F1B5E",
        },
        green: {
          natural: "#557D32",
          soft: "#A8C08A",
          success: "#2F6B2F",
        },
        cream: "#FFF9F4",
        lavender: "#F1E8F8",
        borderLight: "#E8E2DC",
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.08)",
        modal: "0 20px 60px rgba(0,0,0,0.12)",
      },
      borderRadius: {
        soft: "20px",
        large: "28px",
      },
    },
  },
  plugins: [],
} satisfies Config;
