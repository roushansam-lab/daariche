module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        obsidian: "#0C0B0A",
        graphite: "#141311",
        charcoal: "#1C1A17",
        champagne: "#C9A96E",
        "champagne-light": "#DFC28D",
        ivory: "#F4EFE6",
        stone: "#B5ADA0",
        accent: "#C9A96E",
        ink: "#0C0B0A",
      },
    },
  },
  plugins: [],
};
