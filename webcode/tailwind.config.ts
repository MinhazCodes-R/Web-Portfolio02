import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f6f7f9",
        surface: "#ffffff",
        ink: "#11151b",
        body: "#414a57",
        muted: "#5d6673",
        line: "#dde1e7",
        accent: { DEFAULT: "#1d49c4", hover: "#163a9e" },
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      maxWidth: { page: "72rem" },
    },
  },
  plugins: [],
} satisfies Config;
