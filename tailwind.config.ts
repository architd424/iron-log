import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14161C",
        surface: "#1B1E27",
        surface2: "#242833",
        chalk: "#EDEAE3",
        muted: "#8B90A0",
        brass: "#C9A24B",
        teal: "#4FB8A6",
        danger: "#E15554",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
export default config;
