/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#07070a",
          900: "#0a0a0e",
          800: "#0e0e14",
          700: "#14141c",
          600: "#1c1c26",
          500: "#2a2a36"
        },
        volt: {
          DEFAULT: "#c6ff3d",
          soft: "#ddff8a",
          deep: "#9ed41c"
        },
        iris: {
          DEFAULT: "#7b61ff",
          soft: "#a897ff"
        },
        mist: "#f4f4ef"
      },
      fontFamily: {
        sans: ['"Geist"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Geist"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "ui-serif", "Georgia", "serif"],
        mono: ['"Geist Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      letterSpacing: {
        tightest: "-0.055em"
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        "marquee-reverse": "marquee var(--marquee-duration, 40s) linear infinite reverse",
        orbit: "orbit var(--orbit-duration, 60s) linear infinite",
        "orbit-reverse": "orbit var(--orbit-duration, 60s) linear infinite reverse",
        float: "float 6s ease-in-out infinite",
        "pulse-dot": "pulseDot 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "aurora-a": "auroraA 18s ease-in-out infinite",
        "aurora-b": "auroraB 22s ease-in-out infinite",
        "scroll-line": "scrollLine 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        sheen: "sheen 3.6s ease-in-out infinite"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        orbit: {
          to: { transform: "rotate(360deg)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        pulseDot: {
          "0%": { transform: "scale(1)", opacity: "0.7" },
          "70%, 100%": { transform: "scale(2.6)", opacity: "0" }
        },
        auroraA: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "33%": { transform: "translate3d(6%, -8%, 0) scale(1.08)" },
          "66%": { transform: "translate3d(-5%, 6%, 0) scale(0.95)" }
        },
        auroraB: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-8%, -6%, 0) scale(1.12)" }
        },
        scrollLine: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "45%": { transform: "scaleY(1)", transformOrigin: "top" },
          "55%": { transform: "scaleY(1)", transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" }
        },
        sheen: {
          "0%, 60%": { transform: "translateX(-120%) skewX(-20deg)" },
          "100%": { transform: "translateX(220%) skewX(-20deg)" }
        }
      }
    }
  },
  plugins: []
};
