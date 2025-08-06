/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB", // Modern blue
          "light": "#3B82F6",
          "dark": "#1D4ED8",
          "navy": "#1E40AF",
        },
        secondary: {
          DEFAULT: "#10B981", // Modern emerald green
          "light": "#34D399",
          "dark": "#059669",
        },
        accent: {
          DEFAULT: "#F59E0B", // Warm amber
          "light": "#FBBF24",
          "dark": "#D97706",
        },
        neutral: {
          "50": "#F8FAFC",
          "100": "#F1F5F9",
          "200": "#E2E8F0",
          "300": "#CBD5E1",
          "400": "#94A3B8",
          "500": "#64748B",
          "600": "#475569",
          "700": "#334155",
          "800": "#1E293B",
          "900": "#0F172A",
        },
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
        info: "#3B82F6",
      },
      boxShadow: {
        xs: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
        sm: "0px 1px 3px 0px rgba(16, 24, 40, 0.1)",
        md: "0px 4px 6px -1px rgba(16, 24, 40, 0.1)",
        lg: "0px 10px 15px -3px rgba(16, 24, 40, 0.1)",
      },
      maxWidth: {
        "10xl": '1440px'
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        spaceGrotesk: ['Space Grotesk', 'sans-serif'],
      },
      borderRadius: {
        10: "10px"
      }
    },
  },
  plugins: [],
};
