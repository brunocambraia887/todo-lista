/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        /* Paleta Acelera RH — conversão CMYK do manual (Pantone) */
        "acelera-navy": "#41658D", // PMS 533  C70 M55 Y35 K15 — azul marinho principal
        "acelera-blue": "#73A6BF", // PMS 5425 C55 M35 Y25 K0
        "acelera-cyan": "#A6CCDA", // PMS 5435 C35 M20 Y15 K0 — destaque / progresso
        "acelera-red": "#CE0024", // PMS 200  C15 M100 Y85 K5 — títulos e CTAs
        "acelera-gray": "#4C6777", // PMS 431  C65 M50 Y45 K15 — textos corridos
        "acelera-deep": "#3A72A0", // PMS 5405 C75 M50 Y30 K10
        "acelera-page": "#F4F7F9",
        "acelera-white": "#FFFFFF",
      },
      fontFamily: {
        /* Manual: Avenir (corpo) + TT Polls (títulos) */
        sans: ['"Nunito Sans"', "system-ui", "sans-serif"],
        display: ['"Barlow Semi Condensed"', '"Nunito Sans"', "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px rgba(65, 101, 141, 0.08)",
        sidebar: "4px 0 24px rgba(30, 50, 70, 0.15)",
      },
    },
  },
  plugins: [],
};
