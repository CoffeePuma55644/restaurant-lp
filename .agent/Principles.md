# Coding Principles

## Core Philosophy

Build components like LEGO blocks:
- **Small** - Each component does one thing well
- **Reusable** - Used in multiple contexts
- **Composable** - Combined to create complex UIs
- **Predictable** - Consistent behavior and styling

## 1. DRY Principle (Don't Repeat Yourself)

### No Duplicated UI Code

Any repeated Tailwind/DaisyUI pattern must become a reusable component.

#### ❌ Bad: Repeated code
```jsx
// Hero.jsx
<button className="btn btn-primary btn-lg">
  Découvrir le Menu
</button>

// MenuPreview.jsx
<button className="btn btn-primary btn-lg">
  Voir la Carte
</button>

// Footer.jsx
<button className="btn btn-primary btn-lg">
  Réserver
</button>
```

#### ✅ Good: Reusable component
```jsx
// ui/Button.jsx
export default function Button({ children, size = 'md', ...props }) {
  return (
    <button className={`btn btn-primary btn-${size}`} {...props}>
      {children}
    </button>
  );
}

// Usage everywhere
<Button size="lg">Découvrir le Menu</Button>
<Button size="lg">Voir la Carte</Button>
<Button size="lg">Réserver</Button>
```

### Rule of Three
If you write the same code **3 times**, extract it into a component.

---

## 2. DaisyUI First

### Always Check DaisyUI

Before creating a custom component, **always check** if DaisyUI provides it.

DaisyUI components to prefer:
- `btn` instead of custom buttons
- `card` instead of custom cards
- `navbar` instead of custom navigation
- `hero` instead of custom hero sections
- `dropdown` instead of custom dropdowns
- `alert` instead of custom notifications
- `badge` instead of custom labels

#### ✅ Good: Use DaisyUI
```jsx
<button className="btn btn-primary">Click me</button>
<div className="card bg-base-100 shadow-xl">
  <div className="card-body">
    <h2 className="card-title">Card Title</h2>
  </div>
</div>
```

#### ❌ Bad: Recreate from scratch
```jsx
<button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark">
  Click me
</button>
<div className="bg-white rounded-lg p-6 shadow-lg">
  <h2 className="text-xl font-bold">Card Title</h2>
</div>
```

### Custom Components Only When Necessary

Create custom components in `ui/` when:
- DaisyUI doesn't provide the component
- You need complex animations
- You need specific reusable patterns

---

## 3. Clean Component Structure

### Components Must Be Clean

Page-level components must:
- ✅ Import existing UI components
- ✅ Use data separation (arrays of objects)
- ✅ Contain structure, not styling
- ❌ Avoid raw Tailwind classes everywhere
- ❌ Avoid inline replicated styling

#### ❌ Bad: Messy component
```jsx
export default function Features() {
  return (
    <div className="py-20 px-4 lg:px-8 bg-base-200">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4">Services</h2>
        <div className="h-1 w-20 bg-primary mx-auto"></div>
      </div>
      <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-primary">
        <div className="card-body items-center text-center">
          <div className="p-4 bg-base-200 rounded-full mb-4 text-primary">
            <ChefHat size={32} />
          </div>
          <h2 className="card-title">Cuisine Raffinée</h2>
          <p>Des plats préparés avec passion...</p>
        </div>
      </div>
      {/* Repeated 2 more times... */}
    </div>
  );
}
```

#### ✅ Good: Clean component
```jsx
const features = [
  { icon: ChefHat, title: "Cuisine Raffinée", description: "..." },
  { icon: Utensils, title: "Ambiance Unique", description: "..." },
  { icon: Coffee, title: "Vins & Spiritueux", description: "..." },
];

export default function Features() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-200">
      <SectionHeader title="Nos Services Exclusifs" />
      <motion.div 
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </motion.div>
    </section>
  );
}
```

**Benefits:**
- Easy to read and understand
- Data separated from UI
- Reusable components
- Consistent styling

---

## 4. Consistency

### Maintain Project-Wide Consistency

The entire app must follow:
- ✅ The same button styles (variants, sizes)
- ✅ The same spacing rules (4, 8, 16, 20)
- ✅ The same DaisyUI theme (`restaurant`)
- ✅ The same typography scale
- ✅ The same animation patterns
- ✅ The same color palette

### Style Consistency

#### ❌ Bad: Inconsistent styling
```jsx
// Component 1
<button className="px-4 py-2 bg-primary rounded">Click</button>

// Component 2
<button className="px-6 py-3 bg-primary rounded-lg">Click</button>

// Component 3
<button className="p-4 bg-primary rounded-xl">Click</button>
```

#### ✅ Good: Consistent styling
```jsx
// All use the same Button component
<Button>Click</Button>
<Button size="lg">Click</Button>
<Button size="sm">Click</button>
```

### Spacing Consistency

Use the standard scale:
- Small: `4` (1rem)
- Medium: `8` (2rem)
- Large: `16` (4rem)
- XL: `20` (5rem)

```jsx
// ✅ Good
<section className="py-20 px-4 lg:px-8">
<div className="mb-16">
<div className="gap-8">

// ❌ Bad - Random values
<section className="py-17 px-3 lg:px-7">
<div className="mb-13">
<div className="gap-6">
```

---

## 5. Data Separation

### Separate Data from UI

Keep data in arrays/objects, separate from JSX.

#### ❌ Bad: Data mixed with UI
```jsx
<FeatureCard icon={ChefHat} title="Cuisine" description="..." />
<FeatureCard icon={Utensils} title="Ambiance" description="..." />
<FeatureCard icon={Coffee} title="Vins" description="..." />
```

#### ✅ Good: Data separated
```jsx
const features = [
  { icon: ChefHat, title: "Cuisine", description: "..." },
  { icon: Utensils, title: "Ambiance", description: "..." },
  { icon: Coffee, title: "Vins", description: "..." },
];

{features.map((feature, index) => (
  <FeatureCard key={index} {...feature} />
))}
```

**Benefits:**
- Easy to update content
- Prepare for CMS/API integration
- Easy to add/remove items
- Clean JSX

See `DataSeparation.md` for detailed guidelines.

---

## 6. Component Props

### Props Best Practices

#### Accept Children
```jsx
export default function Card({ children }) {
  return (
    <div className="card bg-base-100">
      {children}
    </div>
  );
}
```

#### Provide Defaults
```jsx
export default function Button({ 
  variant = 'primary', 
  size = 'md',
  children 
}) {
  // ...
}
```

#### Spread Native Props
```jsx
export default function Button({ children, className = '', ...props }) {
  return (
    <button className={`btn ${className}`} {...props}>
      {children}
    </button>
  );
}

// Usage
<Button onClick={handleClick} disabled>Click</Button>
```

#### Allow className Overrides
```jsx
export default function Card({ children, className = '' }) {
  return (
    <div className={`card bg-base-100 ${className}`}>
      {children}
    </div>
  );
}

// Usage
<Card className="border-t-4 border-primary">
  {/* content */}
</Card>
```

---

## 7. Motion Animations

### Use Motion for All Animations

Never use plain CSS transitions for complex animations. Use Motion.

#### ✅ Good: Motion animations
```jsx
import { motion } from "motion/react";

<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  {/* content */}
</motion.div>
```

#### ❌ Bad: CSS-only animations
```jsx
<div className="animate-fade-in">
  {/* content */}
</div>
```

### Use Shared Variants

Reuse animation variants from `utils/animations.js`:

```jsx
import { fadeInUp, staggerContainer } from '../utils/animations';

<motion.div variants={staggerContainer}>
  <motion.h1 variants={fadeInUp}>Title</motion.h1>
  <motion.p variants={fadeInUp}>Text</motion.p>
</motion.div>
```

See `Animations.md` for detailed guidelines.

---

## 8. Maintainability

### Build for Future You

Write code that you (or others) can understand in 6 months.

#### Use Descriptive Names
```jsx
// ✅ Good
const features = [...];
const dishes = [...];
const testimonials = [...];

// ❌ Bad
const data = [...];
const items = [...];
const stuff = [...];
```

#### Add Comments for Complex Logic
```jsx
// ✅ Good
// Transform scroll position (0-100px) into navbar background opacity
const backgroundColor = useTransform(
  scrollY, 
  [0, 100], 
  ["rgba(26, 26, 26, 0.5)", "rgba(255, 255, 255, 0.95)"]
);

// ❌ Bad
const backgroundColor = useTransform(scrollY, [0, 100], ["rgba(26, 26, 26, 0.5)", "rgba(255, 255, 255, 0.95)"]);
```

#### Keep Components Small
Each component should do **one thing well**.

```jsx
// ✅ Good - Focused components
<Hero />
<Features />
<MenuPreview />
<Footer />

// ❌ Bad - One giant component
<HomePage />  {/* 1000+ lines */}
```

**Rule:** If a component is over 200 lines, consider splitting it.

---

## 9. File Organization

### Organize by Feature/Type

```
src/
├── components/
│   ├── ui/           # Reusable atoms and molecules
│   └── ...           # Section components
├── utils/            # Helper functions, animations
├── assets/           # Images, logos
└── data/             # Static data (optional)
```

### Import Order
```jsx
// 1. React and external libraries
import React from 'react';
import { motion } from 'motion/react';

// 2. Icons
import { ChefHat, Utensils, Coffee } from 'lucide-react';

// 3. Components
import SectionHeader from './ui/SectionHeader';
import FeatureCard from './ui/FeatureCard';

// 4. Utils and data
import { fadeInUp, staggerContainer } from '../utils/animations';

// 5. Assets
import logo from '../assets/logo.svg';
```

---

## 10. Responsive Design

### Mobile-First Approach

Design for mobile first, then add larger breakpoints.

```jsx
// ✅ Good - Mobile first
className="text-3xl lg:text-5xl"
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
className="px-4 lg:px-8"

// ❌ Bad - Desktop first
className="text-5xl md:text-3xl"
```

### Test All Breakpoints
- Mobile (< 640px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

---

## Summary Checklist

Before committing code, verify:

- [ ] No duplicated UI code (DRY principle)
- [ ] Using DaisyUI components when available
- [ ] Components are small and focused
- [ ] Data separated from UI
- [ ] Using shared animation variants
- [ ] Props have sensible defaults
- [ ] className overrides are accepted
- [ ] Native props are spread
- [ ] Consistent spacing (4, 8, 16, 20)
- [ ] Consistent typography
- [ ] Responsive design tested
- [ ] Code is readable and maintainable
- [ ] Following project file structure

**Remember:** Small, reusable components = clean codebase = predictable UI = happy developers! 🎉