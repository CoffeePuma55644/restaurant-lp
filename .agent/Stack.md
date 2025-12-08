# Tech Stack

## Frontend Framework
- **React 19** (with JSX components)
- **Vite** (bundler and dev server)

## Styling & UI
- **TailwindCSS** (utility-first CSS framework)
- **DaisyUI** (primary UI component library)
  - Custom theme: `restaurant` (defined in `tailwind.config.js`)
  - Applied at root level with `data-theme="restaurant"`

## Animations
- **Motion** (Framer Motion v12) - Used for all animations
  - Declarative animation patterns
  - Viewport-triggered animations (`whileInView`)
  - Scroll-based animations (`useScroll`, `useTransform`)
  - Animation variants stored in `src/utils/animations.js`

## Icons
- **Lucide React** - Icon library
  - Lightweight and customizable
  - Used throughout the app (ChefHat, Utensils, Coffee, MapPin, Phone, Clock, ArrowRight, Star, etc.)

## Additional Libraries
- **@vercel/analytics** - Analytics tracking

## Component Architecture

### Hierarchy
**Atoms** → **Molecules** → **Sections** → **Pages**

### Structure
```
src/
├── components/
│   ├── ui/              # Reusable atomic components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── DishCard.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── IconBadge.jsx
│   │   └── AnimatedShape.jsx
│   ├── Hero.jsx         # Section components
│   ├── Navbar.jsx
│   ├── Features.jsx
│   ├── MenuPreview.jsx
│   └── Footer.jsx
├── utils/
│   └── animations.js    # Shared animation variants
├── assets/
│   ├── images/          # Static images (hero.webp, etc.)
│   └── logo.svg         # Logo file
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Code Style
- Avoid repeated Tailwind/DaisyUI class strings
- Prefer reusable components
- Keep components small and focused
- Maintain a consistent design system
- Separate data from UI (use arrays of objects)
- Use Motion for all animations
- Use Lucide React for all icons

## Build & Development
- **Dev server**: `pnpm dev`
- **Build**: `pnpm build`
- **Preview**: `pnpm preview`
- **Lint**: `pnpm lint`
