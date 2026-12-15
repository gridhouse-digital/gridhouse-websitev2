/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#FF4500",
        ink: "#0F0F0F",
        "ink-deep": "#0A0A0A",
        void: "#050505", // canvas / WebGL backplates (was bg-[#050505])
        shell: "#F4F3ED",
        "text-muted": "#71717A", // neutral mid-gray (= zinc-500); dots, muted UI
        success: "#34D399", // status-positive (= emerald-400); light theme remaps via --gh-success
        "success-deep": "#10B981", // status-positive surfaces/borders (= emerald-500)
      },
      fontFamily: {
        display: ["Newsreader", "Georgia", "Times New Roman", "serif"],
        body: ["Source Sans 3", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      fontSize: {
        "body-sm": ["0.875rem", { lineHeight: "1.45" }],
        "body-md": ["1.0625rem", { lineHeight: "1.5" }],
        "display-sm": ["clamp(1.375rem, 1.28rem + 0.3vw, 1.5rem)", { lineHeight: "1.2" }],
        "display-md": ["clamp(1.75rem, 1.45rem + 0.85vw, 2.25rem)", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "display-lg": ["clamp(2.25rem, 1.85rem + 1.15vw, 3rem)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        "display-hero": ["clamp(2.75rem, 2.1rem + 2.667vw, 4.5rem)", { lineHeight: "1", letterSpacing: "-0.015em" }],
        "display-numeral": ["2.25rem", { lineHeight: "1.1" }],
      },
      letterSpacing: {
        display: "-0.04em",
      },
      maxWidth: {
        rail: "1440px",
      },
      boxShadow: {
        'glow-accent': 'none',
        'glow-accent-subtle': 'none',
        'nav-pill': 'none',
      },
      transitionDuration: {
        '400': '400ms',
      },
      backgroundImage: {
        "shell-border":
          "linear-gradient(to bottom, rgba(113,113,122,0.4), rgba(39,39,42,0.4), rgba(0,0,0,0.8))",
      },
      animation: {},
      keyframes: {},
    },
  },
  plugins: [],
};
