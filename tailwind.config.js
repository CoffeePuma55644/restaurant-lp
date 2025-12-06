import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "orange-vif": "#FF7F11",
        "orange-moyen": "#FF9E43",
        "orange-doux": "#E3882B",
        "orange-fonce": "#C6671F",
        blanc: "#FFFFFF",
        "blanc-doux": "#F7F6F4",
        "gris-clair": "#EAEAEA",
        noir: "#1A1A1A",
        "gris-fonce": "#333333",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Optionnel : ajouter une police si souhaité
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        restaurant: {
          primary: "#FF7F11", // Orange vif
          "primary-content": "#FFFFFF",
          secondary: "#FF9E43", // Orange moyen
          "secondary-content": "#1A1A1A",
          accent: "#E3882B", // Orange doux
          "accent-content": "#FFFFFF",
          neutral: "#1A1A1A", // Noir
          "neutral-content": "#FFFFFF",
          "base-100": "#FFFFFF", // Blanc
          "base-200": "#F7F6F4", // Blanc doux
          "base-300": "#EAEAEA", // Gris clair
          "base-content": "#1A1A1A", // Noir (texte)

          info: "#3ABFF8",
          success: "#36D399",
          warning: "#FBBD23",
          error: "#F87272",
        },
      },
      "light",
      "dark",
    ],
  },
};
