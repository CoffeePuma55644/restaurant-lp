// Features data
import { ChefHat, Utensils, Coffee } from "lucide-react";

export const features = [
  {
    icon: ChefHat,
    title: "Cuisine Raffinée",
    description: "Des plats préparés avec passion par nos chefs étoilés, utilisant des produits locaux et de saison.",
    borderColor: "border-primary",
    iconColor: "text-primary"
  },
  {
    icon: Utensils,
    title: "Ambiance Unique",
    description: "Un cadre élégant et chaleureux, parfait pour vos dîners romantiques ou repas d'affaires.",
    borderColor: "border-secondary",
    iconColor: "text-secondary"
  },
  {
    icon: Coffee,
    title: "Vins & Spiritueux",
    description: "Une sélection rigoureuse des meilleurs crus pour accompagner parfaitement vos mets.",
    borderColor: "border-accent",
    iconColor: "text-accent"
  }
];

// Menu dishes data
export const dishes = [
  {
    name: "Filet de Bœuf Rossini",
    description: "Tendre filet de bœuf, foie gras poêlé, sauce truffe.",
    image: "https://www.boblechef.com/wp-content/uploads/2013/05/blc-recette-filet-mignon-rossini-1-735x490.jpg"
  },
  {
    name: "Saint-Jacques Rôties",
    description: "Noix de Saint-Jacques fraîches, beurre blanc au citron.",
    image: "https://cache.marieclaire.fr/data/photo/w1200_h630_ci/1pg/recette-saint-jacques-roties-ecrase-pomme-de-terre-bisque.jpg"
  },
  {
    name: "Soufflé au Chocolat",
    description: "Chocolat Grand Cru Valrhona, cœur fondant.",
    image: "https://files.meilleurduchef.com/mdc/photo/recette/tarte-souffle-chocolat-cafe/tarte-souffle-chocolat-cafe-640.jpg"
  }
];

// Footer animated shapes data
export const footerShapes = [
  {
    type: "square",
    position: { top: "10px", left: "10px" },
    size: 24,
    color: "border-primary/30",
    animation: "rotate"
  },
  {
    type: "diamond",
    position: { top: "80px", right: "80px" },
    size: 16,
    animation: "scale"
  },
  {
    type: "triangle",
    position: { bottom: "80px", left: "25%" },
    size: 32,
    animation: "float"
  },
  {
    type: "circle",
    position: { bottom: "40px", right: "33%" },
    size: 20,
    color: "border-white/20",
    animation: "pulse"
  }
];

// Footer contact info
export const contactInfo = [
  {
    icon: "MapPin",
    title: "Adresse",
    value: "Socimat, Kinshasa"
  },
  {
    icon: "Phone",
    title: "Réservation",
    value: "+243 012 345 678"
  },
  {
    icon: "Clock",
    title: "Horaires",
    value: "Mar-Dim: 19h - 23h"
  }
];
