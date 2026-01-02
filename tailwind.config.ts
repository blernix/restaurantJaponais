import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette Minimaliste Zen - Kaiseki
        'sumi': '#1A1A1A',        // 墨 (Sumi - encre noire)
        'washi': '#F8F5F0',       // 和紙 (Washi - papier japonais)
        'shinku': '#8B0000',      // 深紅 (Shinku - rouge profond)
        'kin': '#D4AF37',         // 金 (Kin - or)
        'ishi': '#9E9E9E',        // 石 (Ishi - pierre)
      },
      fontFamily: {
        'noto-serif': ['Noto Serif JP', 'serif'],
        'noto-sans': ['Noto Sans JP', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      spacing: {
        // Espacement inspiré du Ma (間) - l'espace vide japonais
        'ma-xs': '1rem',
        'ma-sm': '2rem',
        'ma-md': '4rem',
        'ma-lg': '6rem',
        'ma-xl': '8rem',
      },
    },
  },
  plugins: [],
};

export default config;
