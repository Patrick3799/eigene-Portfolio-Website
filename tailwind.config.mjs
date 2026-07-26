/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14140F",
        paper: "#FAFAF8",
        surface: "#F1F0EB",
        border: "#DCDBD3",
        muted: "#5B5B54",
        accent: {
          DEFAULT: "#25402F",
          light: "#3A5D45",
          dark: "#152219",
        },
      },
      fontFamily: {
        display: ["Archivo", "sans-serif"],
        body: ["Work Sans", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};
