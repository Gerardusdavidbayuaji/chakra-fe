import tailwindcssAnimate from "tailwindcss-animate";
import aspectRatio from "@tailwindcss/aspect-ratio";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "12px",
        xl: "16px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,32,64,0.04), 0 4px 12px rgba(16,32,64,0.04)",
        popover: "0 12px 28px rgba(16,32,64,0.12)",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          hover: "hsl(var(--primary-hover))",
          50: "hsl(var(--primary-50))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        subtle: {
          foreground: "hsl(var(--subtle-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        // Warna status pastel: bg-<nama> text-<nama>-foreground (lolos AA)
        success: { DEFAULT: "#E6F5EC", foreground: "#12693A" },
        info: { DEFAULT: "#E8F0FE", foreground: "#1C4DB8" },
        warning: { DEFAULT: "#FDF1D8", foreground: "#7F4D00" },
        danger: { DEFAULT: "#FDECEB", foreground: "#B42318" },
        neutral: { DEFAULT: "#EEF1F5", foreground: "#475467" },
        violet: { DEFAULT: "#F0ECFD", foreground: "#5434B8" },
      },
    },
  },
  plugins: [tailwindcssAnimate, aspectRatio],
};

