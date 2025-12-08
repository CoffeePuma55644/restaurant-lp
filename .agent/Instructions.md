# Project Instructions

## Overview

This project is a **React + Vite** single-page application for a restaurant landing page, using **TailwindCSS**, **DaisyUI**, **Motion** (Framer Motion), and **Lucide React**. (Use the MCP Context 7 MCP server to learn best practices in the stack I use in my codebase.)

The goal is to maintain:
- ✅ Clean component structure
- ✅ Strong reuse of UI elements
- ✅ Minimal repetition of Tailwind classes
- ✅ Consistent DaisyUI-first design system
- ✅ Smooth animations with Motion
- ✅ Data separation from UI components

## Quick Reference

For detailed guidelines, refer to these files in the `.agent` folder:

- **`Stack.md`** - Complete tech stack, dependencies, and project structure
- **`DesignSystem.md`** - Colors, typography, spacing, and design tokens
- **`Components.md`** - Component inventory with props and usage examples
- **`Animations.md`** - Motion animation patterns and best practices
- **`DataSeparation.md`** - How to separate data from UI components
- **`Principles.md`** - Core coding principles and best practices

## Core Rules

### 1. Component Architecture

**Hierarchy:** Atoms → Molecules → Sections → Pages

- **Atoms:** `Button`, `Card`, `IconBadge`
- **Molecules:** `FeatureCard`, `DishCard`, `SectionHeader`, `AnimatedShape`
- **Sections:** `Hero`, `Navbar`, `Features`, `MenuPreview`, `Footer`
- **Pages:** `App` (assembles all sections)

**Location:**
- Reusable UI components go in `src/components/ui/`
- Section components go in `src/components/`
- Pages assemble components without creating new styles


### 2. DaisyUI First

Always check if DaisyUI provides a component before creating a custom one.

**Use DaisyUI for:**
- Buttons (`btn`)
- Cards (`card`)
- Navigation (`navbar`)
- Hero sections (`hero`)
- Dropdowns (`dropdown`)
- Menus (`menu`)
- Alerts (`alert`)
- Badges (`badge`)

**Only create custom components when:**
- DaisyUI doesn't provide the component
- You need complex animations
- You need specific reusable patterns

### 3. No Duplication

**Rule of Three:** If you write the same UI code 3 times, extract it into a component.

**Bad:**
```jsx
<button className="btn btn-primary btn-lg">Click 1</button>
<button className="btn btn-primary btn-lg">Click 2</button>
<button className="btn btn-primary btn-lg">Click 3</button>
```

**Good:**
```jsx
<Button size="lg">Click 1</Button>
<Button size="lg">Click 2</Button>
<Button size="lg">Click 3</Button>
```

### 4. Data Separation

Separate data from UI components using arrays of objects.

**Bad:**
```jsx
<FeatureCard icon={ChefHat} title="Cuisine" description="..." />
<FeatureCard icon={Utensils} title="Ambiance" description="..." />
```

**Good:**
```jsx
const features = [
  { icon: ChefHat, title: "Cuisine", description: "..." },
  { icon: Utensils, title: "Ambiance", description: "..." },
];

{features.map((feature, index) => (
  <FeatureCard key={index} {...feature} />
))}
```

### 5. Motion for Animations

Use **Motion** (Framer Motion) for all animations.

**Patterns:**
- Viewport animations: `whileInView`
- Scroll animations: `useScroll` + `useTransform`
- Hover animations: `whileHover` + `whileTap`
- Stagger animations: Use `staggerContainer` variant

**Shared variants:** Import from `src/utils/animations.js`

```jsx
import { fadeInUp, staggerContainer } from '../utils/animations';
```

### 6. Component Props

All custom components must:
- ✅ Accept `children` when appropriate
- ✅ Provide default values for optional props
- ✅ Accept `className` for style overrides
- ✅ Spread native props (`...props`)

**Example:**
```jsx
export default function Button({ 
  children, 
  variant = 'primary',
  className = '',
  ...props 
}) {
  return (
    <button className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}
```

### 7. Consistent Styling

**Theme:** `restaurant` (applied with `data-theme="restaurant"`)

**Colors:** Use DaisyUI semantic colors
- `primary`, `secondary`, `accent`
- `neutral`, `base-100`, `base-200`, `base-300`
- Custom colors from `tailwind.config.js` when needed

**Spacing:** Use standard scale (4, 8, 16, 20)
- Section padding: `py-20 px-4 lg:px-8`
- Container max width: `max-w-7xl mx-auto`
- Grid gap: `gap-8`

**Typography:**
- Page titles: `text-5xl lg:text-7xl font-bold`
- Section titles: `text-3xl lg:text-4xl font-bold`
- Card titles: `text-xl font-bold`
- Body text: `text-lg opacity-80`

### 8. File Organization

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
│   ├── images/          # Images
│   └── logo.svg         # Logo
├── App.jsx              # Main app
├── main.jsx             # Entry point
└── index.css            # Global styles
```

### 9. Responsive Design

**Mobile-first approach:**
```jsx
className="text-3xl lg:text-5xl"
className="grid grid-cols-1 md:grid-cols-3"
className="px-4 lg:px-8"
```

**Test all breakpoints:**
- Mobile (< 640px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

### 10. Icons

Use **Lucide React** for all icons:
```jsx
import { ChefHat, Utensils, Coffee, ArrowRight } from 'lucide-react';

<ChefHat size={32} />
```

## Development Workflow

### 1. Before Creating a Component

- [ ] Check if DaisyUI provides it
- [ ] Check if a similar component exists in `ui/`
- [ ] Determine if it's an Atom, Molecule, or Section
- [ ] Plan the props and defaults

### 2. When Creating a Component

- [ ] Use DaisyUI classes when available
- [ ] Accept `children`, `className`, and spread `...props`
- [ ] Add Motion animations if needed
- [ ] Use shared animation variants from `animations.js`
- [ ] Test responsiveness (mobile, tablet, desktop)

### 3. When Using Data

- [ ] Extract repeated data into arrays of objects
- [ ] Define data at the top of the file (or separate file)
- [ ] Use `.map()` to render lists
- [ ] Spread props with `{...object}`
- [ ] Add `key` prop to list items

### 4. Before Committing

- [ ] No duplicated UI code
- [ ] Using DaisyUI components when available
- [ ] Components are small and focused
- [ ] Data separated from UI
- [ ] Animations are smooth and consistent
- [ ] Code is readable and maintainable
- [ ] Responsive design tested

## Common Patterns

### Section Layout
```jsx
<section className="py-20 px-4 lg:px-8 bg-base-100">
  <div className="max-w-7xl mx-auto">
    <SectionHeader title="..." subtitle="..." />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* content */}
    </div>
  </div>
</section>
```

### Viewport Animation
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  {/* content */}
</motion.div>
```

### Stagger Children
```jsx
<motion.div 
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={staggerContainer}
>
  {items.map((item, index) => (
    <motion.div key={index} variants={fadeInUp}>
      <Component {...item} />
    </motion.div>
  ))}
</motion.div>
```

### Hover Effect
```jsx
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  {/* content */}
</motion.div>
```

## Build Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run linter
pnpm lint
```

## Key Takeaways

1. **Pages must only compose existing components** - Never recreate styling from scratch
2. **DaisyUI first** - Use DaisyUI components whenever possible
3. **No duplication** - Extract repeated UI into reusable components
4. **Separate data from UI** - Use arrays of objects
5. **Motion for animations** - Use shared variants from `animations.js`
6. **Consistent styling** - Follow the design system
7. **Mobile-first** - Design for mobile, then scale up
8. **Small components** - Each component does one thing well

---

**Remember:** Build components like LEGO blocks - small, reusable, and composable! 🎉

For detailed information on any topic, refer to the specific `.md` files in this folder.
