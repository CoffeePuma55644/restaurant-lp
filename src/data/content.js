// Features data
import {
  ChefHat,
  Utensils,
  Coffee,
  Star,
  Award,
  Users,
  Flame,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";

export const features = [
  {
    icon: ChefHat,
    title: "Cuisine Raffinée",
    description:
      "Des plats préparés avec passion par nos chefs étoilés, utilisant des produits locaux et de saison.",
    borderColor: "border-primary",
    iconColor: "text-primary",
  },
  {
    icon: Utensils,
    title: "Ambiance Unique",
    description:
      "Un cadre élégant et chaleureux, parfait pour vos dîners romantiques ou repas d'affaires.",
    borderColor: "border-secondary",
    iconColor: "text-secondary",
  },
  {
    icon: Coffee,
    title: "Vins & Spiritueux",
    description:
      "Une sélection rigoureuse des meilleurs crus pour accompagner parfaitement vos mets.",
    borderColor: "border-accent",
    iconColor: "text-accent",
  },
];

// Menu dishes data
export const dishes = [
  {
    name: "Filet de Bœuf Rossini",
    description: "Tendre filet de bœuf, foie gras poêlé, sauce truffe.",
    image:
      "https://www.boblechef.com/wp-content/uploads/2013/05/blc-recette-filet-mignon-rossini-1-735x490.jpg",
  },
  {
    name: "Saint-Jacques Rôties",
    description: "Noix de Saint-Jacques fraîches, beurre blanc au citron.",
    image:
      "https://cache.marieclaire.fr/data/photo/w1200_h630_ci/1pg/recette-saint-jacques-roties-ecrase-pomme-de-terre-bisque.jpg",
  },
  {
    name: "Soufflé au Chocolat",
    description: "Chocolat Grand Cru Valrhona, cœur fondant.",
    image:
      "https://files.meilleurduchef.com/mdc/photo/recette/tarte-souffle-chocolat-cafe/tarte-souffle-chocolat-cafe-640.jpg",
  },
];

// Footer animated shapes data
export const footerShapes = [
  {
    type: "square",
    position: { top: "10px", left: "10px" },
    size: 24,
    color: "border-primary/30",
    animation: "rotate",
  },
  {
    type: "diamond",
    position: { top: "80px", right: "80px" },
    size: 16,
    animation: "scale",
  },
  {
    type: "triangle",
    position: { bottom: "80px", left: "25%" },
    size: 32,
    animation: "float",
  },
  {
    type: "circle",
    position: { bottom: "40px", right: "33%" },
    size: 20,
    color: "border-white/20",
    animation: "pulse",
  },
];

// Footer contact info
export const contactInfo = [
  {
    icon: "MapPin",
    title: "Adresse",
    value: "Socimat, Kinshasa",
  },
  {
    icon: "Phone",
    title: "Réservation",
    value: "+243 012 345 678",
  },
  {
    icon: "Clock",
    title: "Horaires",
    value: "Mar-Dim: 19h - 23h",
  },
];

// TESTIMONIALS DATA
export const testimonials = [
  {
    name: "Sophie Dubois",
    role: "Critique Gastronomique",
    content:
      "Une expérience gastronomique incomparable. Chaque plat est une œuvre d'art. À recommander vivement !",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
  },
  {
    name: "Marc Laurent",
    role: "Chef de Cuisine Renommé",
    content:
      "La meilleure cuisine fine de la région. Les saveurs sont justes, l'ambiance est magique.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
  },
  {
    name: "Amélie Moreau",
    role: "Sommelière Principale",
    content:
      "Une sélection de vins remarquable. Les accords mets-vins sont parfaitement maîtrisés.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces",
  },
];

// STATS DATA
export const stats = [
  {
    number: "15",
    label: "Années d'Excellence",
    icon: Award,
  },
  {
    number: "2500+",
    label: "Clients Heureux",
    icon: Users,
  },
  {
    number: "150+",
    label: "Plats Uniques",
    icon: Flame,
  },
  {
    number: "1",
    label: "Étoile Michelin",
    icon: Star,
  },
];

// CHEF STORY DATA
export const chefStory = {
  name: "Chef Jean-Pierre Beaumont",
  title: "Fondateur & Chef Exécutif",
  image:
    "https://img.freepik.com/photos-gratuite/chef-cuisinant-dans-cuisine-portant-tenue-professionnelle_23-2151208270.jpg?semt=ais_hybrid&w=740&q=80",
  description:
    "Avec plus de 20 ans d'expérience en gastronomie française, le Chef Beaumont a transformé sa passion en une maison prestigieuse. Formé aux côtés des plus grands maîtres culinaires, il crée chaque jour une expérience inoubliable.",
  highlights: [
    "Étoile Michelin depuis 2015",
    "Meilleur Restaurant de la Région 2024",
    "Diplômé de l'Institut Culinaire International",
  ],
};

// GALLERY IMAGES DATA
export const galleryImages = [
  {
    id: 1,
    image:
      "https://plus.unsplash.com/premium_photo-1661878753059-af0b5103f791?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE0fHx8ZW58MHx8fHx8",
    alt: "Ambiance restaurant élégante",
    title: "Ambiance Élégante",
  },
  {
    id: 2,
    image:
      "https://www.fourseasons.com/alt/img-opt/~70.1530.80,4444-0,0000-2839,1111-1597,0000/publish/content/dam/fourseasons/images/web/PAR/PAR_1776_original.jpg",
    alt: "Plat signature du chef",
    title: "Plat Signature",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&h=500&fit=crop",
    alt: "Service premium et attentif",
    title: "Service Premium",
  },
  {
    id: 4,
    image:
      "https://lecomptoirdessaveurs.fr/wp-content/uploads/2025/08/1754953759-mousse-au-chocolat-a-laquafaba-une-recette-sans-oeufs-1024x585.jpg",
    alt: "Dessert raffiné et savoureux",
    title: "Dessert Raffiné",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=600&h=500&fit=crop",
    alt: "Salle principale du restaurant",
    title: "Salle Principale",
  },
  {
    id: 6,
    image:
      "https://cdn.metro-online.com/-/media/Project/MCW/FR_Metro/Images/opengraph-page/blog/cuisine-ouverte.jpg?rev=557c6b47084543f390b1ecd261c3a701",
    alt: "Cuisine ouverte et transparente",
    title: "Cuisine Ouverte",
  },
];

// EXPERIENCE FLOW DATA
export const experienceFlow = [
  {
    step: "1",
    title: "Réservation",
    description:
      "Réservez votre table en quelques clics ou appelez-nous pour une expérience personnalisée.",
  },
  {
    step: "2",
    title: "Accueil",
    description:
      "Nos hôtes vous accueillent chaleureusement et vous guident à votre table en ambiance raffinée.",
  },
  {
    step: "3",
    title: "Dégustation",
    description:
      "Découvrez notre menu signature créé par notre Chef en menu dégustation ou à la carte.",
  },
  {
    step: "4",
    title: "Accord Vin",
    description:
      "Notre sommelier propose des accords parfaits avec nos sélections premium.",
  },
  {
    step: "5",
    title: "Moment Magique",
    description:
      "Savourez chaque instant dans une atmosphère d'exception et d'élégance.",
  },
];
