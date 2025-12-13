# 🎨 Guide de Personnalisation - Restaurant Élégance

## Personnalisation Rapide

Ce guide vous aide à adapter la landing page à votre restaurant spécifique.

---

## 📝 1. Informations de Base

### Fichier : `src/data/content.js`

```javascript
// CHEF STORY - Personnalisez avec vos vrais infos
export const chefStory = {
  name: "Votre Nom", // ← Changez ici
  title: "Votre Titre", // ← Changez ici
  image: "URL_DE_VOTRE_PHOTO", // ← URL photo du chef
  description: "Votre biographie personnelle...", // ← Votre histoire
  highlights: [
    "Votre premier accomplissement",
    "Votre deuxième accomplissement",
    "Votre troisième accomplissement",
  ],
};
```

### Fichier : `src/data/content.js`

```javascript
// CONTACT INFO - Infos du restaurant
export const contactInfo = [
  {
    icon: "MapPin",
    title: "Adresse",
    value: "Votre adresse complète", // ← Changez ici
  },
  {
    icon: "Phone",
    title: "Réservation",
    value: "Votre numéro de téléphone", // ← Changez ici
  },
  {
    icon: "Clock",
    title: "Horaires",
    value: "Vos horaires d'ouverture", // ← Changez ici
  },
];
```

---

## 🍽️ 2. Menu & Plats

### Fichier : `src/data/content.js`

```javascript
export const dishes = [
  {
    name: "Nom du plat", // ← Votre plat
    description: "Description courte du plat", // ← Description
    image: "https://lien-vers-image.jpg", // ← URL de votre image
  },
  // Ajoutez jusqu'à 6 plats
];
```

**Où trouver les images :**

- Unsplash: https://unsplash.com/search/food
- Pexels: https://www.pexels.com/search/food/
- Vos propres photos (compressées avec TinyPNG)

---

## ⭐ 3. Témoignages Clients

### Fichier : `src/data/content.js`

```javascript
export const testimonials = [
  {
    name: "Prénom Nom", // ← Nom du client
    role: "Son titre/métier", // ← Sa profession
    content: "Son avis sur votre restaurant...", // ← Son témoignage
    rating: 5, // ← Note (1-5)
    image: "https://lien-vers-image.jpg", // ← Photo circulaire
  },
  // Ajoutez jusqu'à 5 témoignages
];
```

**Conseil :** Demandez à vos clients satisfaits de vous laisser des avis !

---

## 📊 4. Statistiques Impressionnantes

### Fichier : `src/data/content.js`

```javascript
export const stats = [
  {
    number: "15", // ← Changez le chiffre
    label: "Années d'Excellence", // ← Changez le label
    icon: Award,
  },
  {
    number: "2500+",
    label: "Clients Heureux",
    icon: Users,
  },
  // Personnalisez avec VOS chiffres
];
```

**Vos propres stats :**

- Depuis combien d'années le restaurant existe ?
- Combien de clients par mois/an ?
- Combien de plats offerts ?
- Récompenses obtenues ?

---

## 🖼️ 5. Galerie d'Ambiances

### Fichier : `src/data/content.js`

```javascript
export const galleryImages = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-...", // ← Votre image
    alt: "Description de l'image",
    title: "Titre de l'ambiance",
  },
  // 6 images au total
];
```

**Plan recommandé pour 6 images :**

1. Vue générale de la salle principale
2. Gros plan sur un plat
3. Service ou personnel
4. Dessert raffiné
5. Détail décoratif/table
6. Cuisine ouverte

---

## 🎬 6. Processus d'Expérience

### Fichier : `src/data/content.js`

```javascript
export const experienceFlow = [
  {
    step: "1",
    title: "Votre première étape", // ← Changez
    description: "Description de cette étape...", // ← Changez
  },
  {
    step: "2",
    title: "Deuxième étape", // ← Changez
    description: "...",
  },
  // Jusqu'à 5 étapes
];
```

**Exemple pour un restaurant :**

1. Réservation en ligne ou téléphone
2. Accueil chaleureux
3. Apéritif et amuse-bouche
4. Découverte du menu
5. Dessert et café

---

## 🎨 7. Couleurs & Thème

### Fichier : `tailwind.config.js`

Pour changer les couleurs du thème :

```javascript
colors: {
  "orange-vif": "#FF7F11", // ← Couleur primaire
  "orange-moyen": "#FF9E43",
  "secondary": "#your-color", // ← Couleur secondaire
  "accent": "#your-color", // ← Couleur accent
  // Définissez vos couleurs personnalisées
}
```

**Trouvez vos couleurs :**

- Color Picker: https://www.color-hex.com
- Palette Generator: https://coolors.co

### Appliquer votre couleur

```jsx
// Dans n'importe quel composant
<button className="btn btn-primary"> {/* Utilise votre couleur */}
```

---

## 📱 8. Textes Génériques à Personnaliser

### Navbar (`src/components/Navbar.jsx`)

```jsx
<motion.a className="... uppercase tracking-widest font-bold">
  Élégance {/* ← Changez le nom du restaurant */}
</motion.a>
```

### Hero Section (`src/components/Hero.jsx`)

```jsx
<motion.h1>
  L'Art de la <span className="text-primary">Gastronomie</span>
  {/* ← Changez le titre */}
</motion.h1>

<motion.p>
  Votre tagline personnalisé ici...
  {/* ← Changez le sous-titre */}
</motion.p>
```

### Features (`src/components/Features.jsx`)

Les 3 services sont dans `content.js` :

```javascript
export const features = [
  {
    title: "Votre service 1", // ← Changez
    description: "Description...", // ← Changez
  },
  // ...
];
```

---

## 🔗 9. Liens Externes

### Menu PDF ou Page Menu

```jsx
// Dans Hero ou MenuPreview
<Button onClick={() => window.open("LIEN_VERS_MENU")}>Découvrir le Menu</Button>
```

### Lien de Réservation

```jsx
// Intégrez Calendly, Resy, TheFork, etc.
<Button onClick={() => window.open("https://calendly.com/votre-url")}>
  Réserver une Table
</Button>
```

### Intégration Google Maps

```jsx
// Dans Footer ou Contact
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
  width="100%"
  height="300"
  allowFullScreen=""
  loading="lazy"
></iframe>
```

---

## 📸 10. Remplacer les Images

### Format des Images

- **Format :** JPG ou WebP (plus léger)
- **Dimensions :** 1200x800px ou plus (pour hero)
- **Poids :** < 500KB (compresser avec TinyPNG)
- **Ratio :** Adapté au layout (1:1 pour profils, 4:3 pour plats)

### Outils de Compression

- TinyPNG: https://tinypng.com
- ImageOptim: https://imageoptim.com
- Squoosh: https://squoosh.app

### Uploader vos images

**Option 1 : Dossier local**

```
public/images/
  ├── chef.jpg
  ├── gallery-1.jpg
  ├── plat-1.jpg
  └── ...
```

Puis utiliser :

```javascript
image: "/images/chef.jpg";
```

**Option 2 : URL externe**

```javascript
image: "https://votre-domaine.com/images/chef.jpg";
image: "https://cdn.example.com/images/chef.jpg";
```

---

## 🎯 11. Appels à l'Action (CTA)

### Modifier les CTA

Tous les boutons réservation :

```jsx
// Exemple dans Hero.jsx
<Button variant="primary" size="lg">
  Réserver Dès Maintenant {/* ← Changez le texte */}
</Button>
```

### Ajouter des liens réels

```jsx
<Button
  variant="primary"
  onClick={() => window.location.href = 'tel:+243123456789'}
>
  Appeler pour Réserver
</Button>

<Button
  variant="primary"
  onClick={() => window.open('https://www.thefork.com/...', '_blank')}
>
  Réserver sur TheFork
</Button>
```

---

## 🎭 12. Animations Personnalisées

### Ajouter une animation personnalisée

```jsx
// Dans n'importe quel composant
import { motion } from "motion/react";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: 0.2 }}
  viewport={{ once: true }}
>
  Votre contenu animé
</motion.div>;
```

### Variants réutilisables

Ajoutez dans `src/utils/animations.js` :

```javascript
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};
```

---

## ✅ Checklist de Personnalisation

- [ ] Remplacer le nom du restaurant
- [ ] Ajouter l'adresse et téléphone réels
- [ ] Mettre à jour les horaires
- [ ] Ajouter une photo du chef
- [ ] Écrire la biographie du chef
- [ ] Remplacer les 3 plats du menu
- [ ] Ajouter des témoignages clients
- [ ] Mettre à jour les chiffres/statistiques
- [ ] Remplacer les 6 images de galerie
- [ ] Personnaliser les 5 étapes d'expérience
- [ ] Changer les couleurs du thème
- [ ] Ajouter les vrais liens (réservation, menu)
- [ ] Tester le site mobile
- [ ] Vérifier tous les liens externes
- [ ] Compresser toutes les images

---

## 🚀 Commandes Utiles

```bash
# Démarrer le serveur
pnpm run dev

# Construire pour production
pnpm run build

# Prévisualiser la build
pnpm run preview

# Vérifier les erreurs
pnpm run lint
```

---

## 📞 Besoin d'Aide ?

### Ressources

- **Documentation Motion** : https://motion.dev
- **Documentation Tailwind** : https://tailwindcss.com
- **Documentation React** : https://react.dev
- **DaisyUI Components** : https://daisyui.com/components

### Forum & Community

- Stack Overflow avec le tag `reactjs`
- Reddit r/reactjs
- Discord React Community

---

**Bon courage pour personnaliser votre landing page ! 🍽️✨**
