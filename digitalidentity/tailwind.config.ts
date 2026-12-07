import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#171717",
        orange: {
          DEFAULT: "#E58B35",
          hover: "#d17a2a",
        },
        offwhite: "#F7F6F3",
        muted: "#777777",
      },
    },
  },
  plugins: [],
};
export default config;