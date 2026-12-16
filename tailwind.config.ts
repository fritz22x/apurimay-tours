import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: "#f5f9fc",
        forest: "#15517b",
        canyon: "#a36b3c",
        sun: "#d89944",
        mist: "#eaf4fc",
      },
      boxShadow: {
        soft: "0 18px 40px rgba(21, 39, 33, 0.12)",
      },
      fontFamily: {
        display: ["var(--font-outfit)", "sans-serif"],
        heading: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
