/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0D0D0D",
        anthracite: "#2A2A2A",
        platinum: "#F2F2F2",
        fuchsia: "#B3005E",
        slate: "#8E8E8E",
        "border-low": "#3A3A3A",
      },
      fontFamily: {
        montserrat: ["var(--font-montserrat)", "sans-serif"],
        mono: ["var(--font-roboto-mono)", "monospace"],
      },
      spacing: {
        xs: "4px",
        sm: "16px",
        md: "32px",
        lg: "64px",
        xl: "96px",
      },
      maxWidth: {
        "max-width": "1280px",
      },
    },
  },
  plugins: [],
};
