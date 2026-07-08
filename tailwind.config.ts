import type { Config } from "tailwindcss";

/**
 * Racak Studio — design tokens centralizados.
 * Cores, tipografia e espaçamento vivem aqui (não espalhados nos componentes).
 * Paleta principal: uso de tempero (ícones, bordas, detalhes, backgrounds sutis).
 * Gradiente de destaque: exclusivo do texto Instrument Serif itálico em headlines.
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fundo do site: sempre branco.
        canvas: "#FFFFFF",
        ink: {
          DEFAULT: "#0A0A0B", // texto principal
          soft: "#3A3A40", // texto de apoio
          muted: "#6B6B73", // legendas / labels
          faint: "#9A9AA2", // detalhes discretos
        },
        line: "#EAEAEC", // bordas / divisores
        // Paleta principal (tempero).
        brand: {
          purple: "#AC04F9",
          pink: "#F84C85",
          coral: "#FE794F",
          amber: "#FDAD14",
        },
        // Tons do gradiente de destaque (NÃO intercambiáveis com a paleta).
        accent: {
          purple: "#A900FF",
          pink: "#FF5379",
          amber: "#FEB012",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument)", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.03em", // padrão Inter em todo o site
      },
      lineHeight: {
        display: "1", // 100% em H1/H2 de hero e headlines
        body: "1.2", // 120% em texto corrido
      },
      fontSize: {
        // Escala tipográfica com tipografia grande como protagonista.
        "display-2xl": ["clamp(3.5rem, 8vw, 8.5rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.75rem, 6vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 4.5vw, 4rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
      },
      spacing: {
        // Escala baseada em múltiplos de 4px, com respiros de seção.
        section: "clamp(5rem, 12vh, 11rem)",
        "section-sm": "clamp(3.5rem, 8vh, 7rem)",
        gutter: "clamp(1.25rem, 5vw, 4.5rem)",
      },
      maxWidth: {
        shell: "1600px",
        prose: "68ch",
      },
      backgroundImage: {
        "accent-gradient":
          "linear-gradient(100deg, #A900FF 0%, #FF5379 52%, #FEB012 100%)",
        "brand-gradient":
          "linear-gradient(120deg, #AC04F9 0%, #F84C85 40%, #FE794F 72%, #FDAD14 100%)",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out-soft": "cubic-bezier(0.65, 0.05, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "glow-drift": {
          "0%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(18%,-22%,0) scale(1.4)" },
          "66%": { transform: "translate3d(-22%,16%,0) scale(0.8)" },
          "100%": { transform: "translate3d(0,0,0) scale(1)" },
        },
        "float-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
        "glow-drift": "glow-drift 9s ease-in-out infinite",
        "float-soft": "float-soft 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
