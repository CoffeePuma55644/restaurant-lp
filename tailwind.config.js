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
};
