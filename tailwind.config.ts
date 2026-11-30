import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Warm Luxury Palette
        cream: {
          DEFAULT: "#F5F0E8",
          50: "#FCFAF7",
          100: "#F5F0E8",
          200: "#EFE8DE",
          300: "#E2D7C8",
        },
        terracotta: {
          DEFAULT: "#B58B70",
          hover: "#A3785D",
          dark: "#8E654D",
          light: "#EADCD3",
          subtle: "#F8F3EF",
        },
        cocoa: {
          DEFAULT: "#76594B",
          hover: "#644A3D",
          dark: "#4E3A31",
          light: "#D4C5BD",
          subtle: "#F0EAE6",
        },
        charcoal: {
          DEFAULT: "#292C29",
          dark: "#1E201E",
          soft: "#3F423F",
          muted: "#666A66",
          subtle: "#8D928D",
          border: "#E2D7C8",
        },
        // Backward compatibility mappings strictly aligned to Warm Luxury
        aurevia: {
          forest: {
            DEFAULT: "#76594B", // Remapped to Cocoa
            50: "#FAF7F2",
            100: "#F5F0E8",
            200: "#EADCD3",
            300: "#D4C5BD",
            400: "#B58B70",
            500: "#8E654D",
            600: "#76594B",
            700: "#644A3D",
            800: "#4E3A31",
            900: "#76594B",
            950: "#292C29",     // Remapped to Charcoal
          },
          sage: {
            DEFAULT: "#B58B70", // Remapped to Terracotta
            50: "#FAF7F2",
            100: "#F7F2EE",
            200: "#EADCD3",
            300: "#D8CDC6",
            400: "#C49E86",
            500: "#B58B70",
            600: "#A3785D",
            700: "#8E654D",
            800: "#76594B",
            900: "#292C29",
          },
          warm: {
            50: "#FFFFFF",
            100: "#F5F0E8",     // Warm cream
            200: "#EFE8DE",
            300: "#E2D7C8",
            400: "#D0C2B0",
            500: "#B58B70",
            600: "#A3785D",
            700: "#8E654D",
            800: "#76594B",
            900: "#292C29",
          },
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "'Inter'", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(41, 44, 41, 0.04), 0 1px 4px -1px rgba(41, 44, 41, 0.02)',
        'soft': '0 10px 30px -5px rgba(41, 44, 41, 0.06), 0 4px 10px -2px rgba(41, 44, 41, 0.03)',
        'soft-lg': '0 20px 40px -10px rgba(41, 44, 41, 0.08), 0 8px 16px -4px rgba(41, 44, 41, 0.04)',
        'soft-xl': '0 25px 60px -15px rgba(41, 44, 41, 0.10)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
};

export default config;