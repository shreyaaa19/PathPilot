/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef1f8",
          100: "#d6dcee",
          200: "#aeb9dd",
          300: "#8393c7",
          400: "#5567ab",
          500: "#374a8c",
          600: "#26356b",
          700: "#1a2650",
          800: "#111a3b",
          900: "#0a1129",
          950: "#060a1a",
        },
        indigo: {
          50: "#eef0fe",
          100: "#dde1fd",
          200: "#b7bffb",
          300: "#8f9cf7",
          400: "#6c78f0",
          500: "#4f4fe8",
          600: "#4338ca",
          700: "#372da3",
          800: "#2c2582",
          900: "#221d63",
        },
        violet: {
          50: "#f4effe",
          100: "#e6dafc",
          200: "#cdb6f9",
          300: "#b18cf3",
          400: "#9763ea",
          500: "#8043dd",
          600: "#6d2fc4",
          700: "#5a26a0",
          800: "#481f80",
          900: "#391963",
        },
        teal: {
          50: "#eafbf8",
          100: "#cef5ee",
          200: "#9de9dd",
          300: "#67d5c7",
          400: "#3cbcae",
          500: "#26a091",
          600: "#1c8175",
          700: "#19675e",
          800: "#18524c",
          900: "#164440",
        },
        sand: {
          50: "#faf8f4",
          100: "#f4efe5",
          200: "#e8dfcc",
          300: "#d8c9a8",
          400: "#c4ac7c",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      borderRadius: {
        xs: "6px",
        sm: "10px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(10,17,41,0.08), 0 8px 24px -8px rgba(10,17,41,0.10)",
        card: "0 4px 16px -4px rgba(10,17,41,0.12), 0 16px 40px -12px rgba(10,17,41,0.14)",
        glow: "0 0 0 1px rgba(79,79,232,0.15), 0 8px 32px -8px rgba(109,47,196,0.35)",
      },
      backgroundImage: {
        "path-gradient":
          "radial-gradient(120% 120% at 10% 0%, rgba(79,79,232,0.16) 0%, rgba(10,17,41,0) 55%), radial-gradient(90% 90% at 90% 10%, rgba(38,160,145,0.14) 0%, rgba(10,17,41,0) 60%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(14px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "path-draw": {
          "0%": { strokeDashoffset: 400 },
          "100%": { strokeDashoffset: 0 },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "path-draw": "path-draw 2.2s ease-out forwards",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
