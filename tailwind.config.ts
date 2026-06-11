import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#faf8f4",
        ink: "#1c1a17",
        muted: "#6b645c",
        line: "#e7e1d8",
        clay: {
          DEFAULT: "#b5603c",
          dark: "#9a4e2f",
          light: "#f3e3da",
        },
        sage: "#5c6657",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "44rem",
        wide: "75rem",
      },
    },
  },
  plugins: [],
};

export default config;
