import type { Config } from "tailwindcss";

const config: Config = {  
  content: ["./src/**/*.{ts,tsx}"],  
  theme: {  
    extend: {  
      colors: {  
        navy: { DEFAULT: "#0B1220", 900: "#070B14", 800: "#0B1220", 700: "#111A2E", 600: "#1B2742" },  
        paper: "#F8FAFC",  
        ink: "#0B1220",  
        transform: "#3B82F6",  
        quadratic: "#A855F7",  
        exponential: "#22C55E",  
        rational: "#F97316",  
        absolute: "#EC4899",  
        inverse: "#14B8A6",  
        piecewise: "#EAB308",  
        operations: "#8B5CF6",  
        error: "#EF4444",  
        success: "#22C55E",  
      },  
      fontFamily: {  
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],  
        serif: ["var(--font-serif)", "Georgia", "serif"],  
        mono: ["var(--font-mono)", "monospace"],  
      },  
      backgroundImage: {  
        "grid-paper": "linear-gradient(rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.07) 1px, transparent 1px)",  
      },  
      backgroundSize: {  
        "grid-sm": "24px 24px",  
        "grid-lg": "48px 48px",  
      },  
      animation: {  
        "drift-slow": "drift 60s linear infinite",  
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",  
      },  
      keyframes: {  
        drift: { "0%": { backgroundPosition: "0 0" }, "100%": { backgroundPosition: "48px 48px" } },  
        pulseGlow: {  
          "0%,100%": { opacity: "0.6", filter: "blur(8px)" },  
          "50%": { opacity: "1", filter: "blur(4px)" },  
        },  
      },  
    },  
  },  
  plugins: [],  
};  
export default config;

