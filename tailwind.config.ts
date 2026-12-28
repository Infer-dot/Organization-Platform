import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { cyan: "#00bcda", deep: "#0b6983", navy: "#042130", soft: "#f6f9fa", body: "#535862" },
    fontFamily: { display: ["Figtree", "sans-serif"], sans: ["Lato", "sans-serif"] },
  } },
} satisfies Config;
