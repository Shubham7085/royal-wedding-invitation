import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { roseveil: "#f7e8e9", mauve: "#a77e99", champagne: "#c8a66a" } } },
  plugins: []
};
export default config;
