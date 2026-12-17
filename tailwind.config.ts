import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ink: "#000000",
        fog: "#6B6B6B",
        line: "#E5E5E5",
      },
      fontFamily: {
        sans: ["var(--font-grotesk)", "var(--font-noto)", "Apple SD Gothic Neo", "sans-serif"],
      },
      keyframes: {
        // 천이 아래에서 위로 펼쳐지는 전환 — 랜딩 히어로 하나에만 쓴다
        drape: {
          "0%": { clipPath: "inset(100% 0 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
      },
      animation: {
        drape: "drape 900ms cubic-bezier(0.65, 0, 0.35, 1) both",
      },
    },
  },
  plugins: [],
};
export default config;
