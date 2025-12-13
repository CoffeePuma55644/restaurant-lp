# 🍽️ Restaurant Élégance - Landing Page Premium

Une landing page moderne et élégante pour un restaurant gastronomique, construite avec React, Vite, Tailwind CSS, DaisyUI et Motion (Framer Motion).

## ✨ Caractéristiques

### 🎯 Sections Incluses

- **Hero** - Section d'accueil avec image arrière-plan et CTA
- **Features** - Services exclusifs (Cuisine, Ambiance, Vins)
- **Stats** - Statistiques impressionnantes (15 ans, 2500+ clients, etc.)
- **Menu Preview** - 3 plats signatures avec images et évaluations
- **CTA Premium** - Appel à l'action magnifique avec animations
- **Chef Story** - Présentation du chef et accomplissements
- **Gallery** - Galerie masonry d'ambiances
- **Experience Flow** - Processus d'expérience en 5 étapes
- **Testimonials** - Avis de clients prestigieux
- **Footer** - Informations et formes animées

### 🎨 Design Premium

- ✅ Composants réutilisables et modulaires
- ✅ Animations fluides avec Motion
- ✅ Design responsive (mobile-first)
- ✅ Gradients et effets visuels sophistiqués
- ✅ Thème customisé DaisyUI
- ✅ Performance optimisée

### 🛠️ Stack Technologique

- **React** - Framework UI
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Utility-first CSS
- **DaisyUI** - Composants UI
- **Motion** - Animations
- **Lucide React** - Icônes

## 📂 Structure du Projet

```
restaurant-lp/
├── src/
│   ├── components/
│   │   ├── ui/                    # Composants réutilisables
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── IconBadge.jsx
│   │   │   ├── FeatureCard.jsx
│   │   │   ├── DishCard.jsx
│   │   │   ├── SectionHeader.jsx
│   │   │   ├── AnimatedShape.jsx
│   │   │   ├── TestimonialCard.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── GalleryImage.jsx
│   │   │   └── ExperienceStep.jsx
│   │   ├── Hero.jsx               # Sections principales
│   │   ├── Navbar.jsx
│   │   ├── Features.jsx
│   │   ├── Stats.jsx
│   │   ├── MenuPreview.jsx
│   │   ├── CTASection.jsx
│   │   ├── ChefStory.jsx
│   │   ├── Gallery.jsx
│   │   ├── Experience.jsx
│   │   ├── Testimonials.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── content.js             # Données des sections
│   ├── utils/
│   │   └── animations.js          # Variants Motion
│   ├── assets/                    # Images & logo
│   ├── App.jsx                    # Composant principal
│   ├── main.jsx                   # Point d'entrée
│   └── index.css                  # Styles globaux
├── public/                        # Assets statiques
├── tailwind.config.js             # Configuration Tailwind
├── vite.config.js                 # Configuration Vite
└── package.json                   # Dépendances
```

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 16+
- pnpm (recommandé) ou npm

### Installation

```bash
# Cloner le repo
git clone <repo-url>
cd restaurant-lp

# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm run dev

# Construire pour la production
pnpm run build

# Prévisualiser la build
pnpm run preview
```

## 🎨 Architecture des Composants

### Hiérarchie des Composants

```
Atoms (éléments basiques)
├── Button
├── Card
└── IconBadge

Molecules (composants composés)
├── FeatureCard
├── DishCard
├── SectionHeader
├── AnimatedShape
├── TestimonialCard
├── StatCard
├── GalleryImage
└── ExperienceStep

Sections (blocs de page)
├── Hero
├── Features
├── Stats
├── MenuPreview
├── CTASection
├── ChefStory
├── Gallery
├── Experience
├── Testimonials
└── Footer

Pages
└── App
```

## 📊 Données & Contenu

Toutes les données sont dans `src/data/content.js` :

- `features` - Services du restaurant
- `dishes` - Plats du menu
- `testimonials` - Avis clients
- `stats` - Statistiques
- `chefStory` - Présentation du chef
- `galleryImages` - Images galerie
- `experienceFlow` - Processus d'expérience
- `contactInfo` - Informations contact
- `footerShapes` - Formes animées

**Pour personnaliser :** Éditez simplement les valeurs dans ce fichier.

## 🎬 Animations

Utilise Motion (Framer Motion) pour les animations :

- `whileInView` - Déclenche à l'apparition
- `whileHover` - Survol de la souris
- `whileTap` - Clic de la souris
- `initial/animate` - États initiaux/finaux
- `staggerContainer` - Décalage entre enfants

Voir `src/utils/animations.js` pour les variants réutilisables.

## 🎯 Bonnes Pratiques Appliquées

✅ **DRY Principle** - Pas de duplication de code
✅ **Composants Réutilisables** - Architecture modulaire
✅ **Séparation Données/UI** - Contenus dans `content.js`
✅ **Design System** - DaisyUI + Tailwind cohésifs
✅ **Performance** - Lazy loading, animations optimisées
✅ **Responsive** - Mobile-first, tous les breakpoints
✅ **Accessibilité** - Sémantique HTML, ARIA props
✅ **Code Clean** - ESLint, format cohérent

## 🔧 Configuration

### Tailwind CSS

Configuré avec thème personnalisé `restaurant` dans `tailwind.config.js`

Couleurs personnalisées disponibles :

- `orange-vif`, `orange-moyen`, `orange-doux`, `orange-fonce`
- `blanc`, `blanc-doux`, `gris-clair`, `noir`, `gris-fonce`

### DaisyUI Theme

```jsx
<div data-theme="restaurant">// Thème appliqué automatiquement</div>
```

## 📱 Responsive Design

Breakpoints utilisés (Tailwind) :

- `sm` - 640px
- `md` - 768px
- `lg` - 1024px
- `xl` - 1280px
- `2xl` - 1536px

Chaque section est optimisée pour tous les écrans.

## 🚀 Déploiement

### Sur Vercel

```bash
# Installation Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Sur Netlify

```bash
# Construire le projet
pnpm run build

# Netlify déploiera automatiquement depuis Git
```

### Générique (Serveur Web)

```bash
pnpm run build
# Uploader le dossier 'dist' sur votre serveur web
```

## 📈 Performance

Optimisations incluses :

- Code splitting avec Vite
- Tree shaking CSS inutilisé
- Lazy loading des composants
- Images optimisées
- Animations hardware-accelerated
- Bundle optimisé

Vérifiez avec Google Lighthouse :

```bash
pnpm run build
pnpm run preview
# Auditer dans DevTools
```

## 🎓 Apprentissage

### Ressources

- **Motion Docs** : https://motion.dev
- **Tailwind Docs** : https://tailwindcss.com
- **React Docs** : https://react.dev
- **DaisyUI** : https://daisyui.com

### Exemple : Ajouter une Animation Personnalisée

```jsx
import { motion } from "motion/react";

export default function MyComponent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      Contenu animé
    </motion.div>
  );
}
```

## 🐛 Dépannage

### Animations ne fonctionnent pas

→ Vérifiez que Motion est correctement importé :

```jsx
import { motion } from "motion/react";
```

### Images ne s'affichent pas

→ Vérifiez les URLs dans `src/data/content.js`

### Styles Tailwind non appliqués

→ Assurez-vous que le fichier est scanné dans `tailwind.config.js`

### Problèmes de build

```bash
# Nettoyer et réinstaller
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm run build
```

## 📄 Licence

Ce projet est fourni à titre d'exemple éducatif.

## 👨‍💼 Améliorations Futures

- [ ] Newsletter subscription
- [ ] Intégration réservation en ligne
- [ ] Section blog/actualités
- [ ] Galerie vidéo
- [ ] Mode sombre
- [ ] Multilangue i18n
- [ ] CMS intégration
- [ ] Analytics avancés

## 📞 Support & Contact

Pour des questions ou améliorations :

- Consultez la documentation fournie
- Étudiez les composants existants
- Explorez la structure du code

---

**Bon développement ! 🍽️✨**
