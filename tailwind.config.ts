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
        // 2026-12-17 화보 톤: 크림 바탕 + 에스프레소 글자. 색은 여전히 천·사진에서만.
        ink: "#2A1F1A",
        fog: "#7A6D64",
        line: "#E4D9CC",
        edge: "#CDBFAF",
        cream: "#F5EFE7",
        sand: "#ECE3D8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "var(--font-noto)", "Apple SD Gothic Neo", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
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
