/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#F5F7FA",
        paper: "#0B0D12",
        surface: "#171B24",
        border: "#242938",
        muted: "#9BA6B8",
        accent: {
          DEFAULT: "#38BDF8",
          light: "#7DD3FC",
          dark: "#0C4A6E",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        glow: "0 0 40px -10px theme(colors.accent.light)",
      },
    },
  },
  plugins: [],
};
