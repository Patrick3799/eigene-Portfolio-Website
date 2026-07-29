/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#33302B",
        paper: "#FAF7F2",
        surface: "#F3EEE6",
        border: "#E8E0D3",
        muted: "#6B6459",
        accent: {
          DEFAULT: "#A85A2E",
          light: "#D9A272",
          dark: "#7A4020",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(51, 48, 43, 0.15)",
      },
    },
  },
  plugins: [],
};
