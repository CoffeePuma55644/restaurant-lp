# Components Guidelines

## Philosophy

The project uses a **reusable component architecture**.  
UI elements must not be duplicated across multiple pages or sections.  
Small atomic components are preferred.

Components fall into three levels:
- **Atoms:** minimal elements (Button, IconBadge, Card)
- **Molecules:** composed of atoms (FeatureCard, DishCard, SectionHeader)
- **Sections:** larger UI blocks (Hero, Features, MenuPreview, Footer, Navbar)

Pages only assemble these components.

## Component Hierarchy

```
Atoms
├── Button
├── Card
└── IconBadge

Molecules
├── FeatureCard (uses Card + IconBadge)
├── DishCard (uses custom structure)
├── SectionHeader
└── AnimatedShape

Sections
├── Hero
├── Navbar
├── Features (uses FeatureCard)
├── MenuPreview (uses DishCard)
└── Footer (uses AnimatedShape)

Pages
└── App (assembles all sections)
```

## UI Components Inventory

### Atoms

#### 1. Button
**Path:** `src/components/ui/Button.jsx`

Reusable button component with variants, sizes, icons, and animations.

**Props:**
- `variant` - 'primary' | 'secondary' | 'outline' | 'ghost' | 'circle' (default: 'primary')
- `size` - 'sm' | 'md' | 'lg' | 'wide' (default: 'md')
- `icon` - Lucide icon component (optional)
- `iconPosition` - 'left' | 'right' (default: 'right')
- `className` - Additional Tailwind classes (optional)
- `...props` - All native button props (onClick, disabled, etc.)

**Features:**
- Motion animations (whileHover, whileTap)
- Icon support on left or right
- DaisyUI variant classes
- Spreads native button props

**Usage:**
```jsx
import Button from './ui/Button';
import { ArrowRight } from 'lucide-react';

// Primary button
<Button variant="primary" size="lg">
  Découvrir le Menu
</Button>

// Outline button
<Button variant="outline" size="lg">
  Réserver une Table
</Button>

// Button with icon
<Button size="wide" icon={ArrowRight}>
  Voir la Carte Complète
</Button>

// Icon on left
<Button icon={ArrowRight} iconPosition="left">
  Next
</Button>
```

---

#### 2. Card
**Path:** `src/components/ui/Card.jsx`

Base card component with optional hover effects.

**Props:**
- `children` - Card content (required)
- `hoverable` - boolean - Adds hover animation (default: false)
- `className` - Additional Tailwind classes (optional)
- `...props` - All native div props

**Features:**
- DaisyUI card styling
- Optional hover effects (scale, shadow)
- Motion wrapper for animations

**Usage:**
```jsx
import Card from './ui/Card';

// Basic card
<Card>
  <div className="card-body">
    <h2 className="card-title">Card Title</h2>
    <p>Card content...</p>
  </div>
</Card>

// Card with hover effect
<Card hoverable>
  <div className="card-body">
    <h2 className="card-title">Hoverable Card</h2>
  </div>
</Card>

// Card with custom classes
<Card className="border-t-4 border-primary">
  <div className="card-body">
    <h2 className="card-title">Custom Card</h2>
  </div>
</Card>
```

---

#### 3. IconBadge
**Path:** `src/components/ui/IconBadge.jsx`

Circular badge with icon and background.

**Props:**
- `icon` - Lucide icon component (required)
- `size` - number - Icon size in pixels (default: 32)
- `className` - Icon color class (default: 'text-primary')
- `bgClassName` - Background class (default: 'bg-base-200')

**Features:**
- Circular badge design
- Customizable icon size and colors
- Consistent padding

**Usage:**
```jsx
import IconBadge from './ui/IconBadge';
import { ChefHat } from 'lucide-react';

// Default badge
<IconBadge icon={ChefHat} />

// Custom colors
<IconBadge 
  icon={ChefHat} 
  className="text-secondary"
  bgClassName="bg-primary/10"
/>

// Custom size
<IconBadge 
  icon={ChefHat} 
  size={48}
  className="text-accent"
/>
```

---

### Molecules

#### 4. FeatureCard
**Path:** `src/components/ui/FeatureCard.jsx`

Specialized card for displaying features/services with icon, title, and description.

**Props:**
- `icon` - Lucide icon component (required)
- `title` - string - Feature title (required)
- `description` - string - Feature description (required)
- `borderColor` - Tailwind border class (default: 'border-primary')
- `iconColor` - Tailwind text class (default: 'text-primary')
- `...props` - Passed to motion wrapper

**Features:**
- Uses Card and IconBadge components
- fadeInUp animation variant
- Centered content layout
- Hover effects

**Usage:**
```jsx
import FeatureCard from './ui/FeatureCard';
import { ChefHat } from 'lucide-react';

<FeatureCard 
  icon={ChefHat}
  title="Cuisine Raffinée"
  description="Des plats préparés avec passion par nos chefs étoilés, utilisant des produits locaux et de saison."
  borderColor="border-primary"
  iconColor="text-primary"
/>

// With stagger animation
<motion.div variants={staggerContainer}>
  {features.map((feature, index) => (
    <FeatureCard key={index} {...feature} />
  ))}
</motion.div>
```

---

#### 5. DishCard
**Path:** `src/components/ui/DishCard.jsx`

Card for displaying menu items with image, rating, name, and description.

**Props:**
- `name` - string - Dish name (required)
- `description` - string - Dish description (required)
- `image` - string - Image URL (required)
- `rating` - number - Star rating 1-5 (default: 5)
- `index` - number - For stagger animation delay (default: 0)

**Features:**
- DaisyUI mockup-window styling
- Image hover zoom effect
- Star rating display
- Viewport-triggered animation
- Group hover effects

**Subcomponents:**
- `StarRating` - Renders star icons (internal)

**Usage:**
```jsx
import DishCard from './ui/DishCard';

<DishCard 
  name="Filet de Bœuf Rossini"
  description="Tendre filet de bœuf, foie gras poêlé, sauce truffe."
  image="https://..."
  rating={5}
  index={0}
/>

// In a list with stagger effect
{dishes.map((dish, index) => (
  <DishCard 
    key={index} 
    {...dish} 
    index={index}
  />
))}
```

---

#### 6. SectionHeader
**Path:** `src/components/ui/SectionHeader.jsx`

Reusable animated section header with title, subtitle, and optional divider.

**Props:**
- `title` - string - Main heading (required)
- `subtitle` - string - Subtitle/description (optional)
- `showDivider` - boolean - Show decorative line (default: true)
- `className` - Additional classes (optional)

**Features:**
- Viewport-triggered animations
- Staggered title/subtitle animation
- Decorative divider (hidden if subtitle present)
- Centered layout

**Usage:**
```jsx
import SectionHeader from './ui/SectionHeader';

// Title only with divider
<SectionHeader 
  title="Nos Services Exclusifs"
/>

// Title with subtitle (no divider)
<SectionHeader 
  title="Découvrez Nos Plats Signature"
  subtitle="Laissez-vous tenter par notre sélection de plats signatures, créés pour éveiller vos sens."
/>

// Custom classes
<SectionHeader 
  title="À Propos"
  subtitle="Notre histoire..."
  className="mb-20"
/>
```

---

#### 7. AnimatedShape
**Path:** `src/components/ui/AnimatedShape.jsx`

Animated decorative shapes for backgrounds (square, diamond, triangle, circle).

**Props:**
- `type` - 'square' | 'diamond' | 'triangle' | 'circle' (required)
- `className` - Additional classes (optional)

**Features:**
- Four shape types with unique animations
- Infinite loop animations
- Positioned absolutely
- Semi-transparent styling

**Shape Animations:**
- **square**: Rotates 360°, floats up/down
- **diamond**: Rotates and scales
- **triangle**: Floats vertically, rotates slightly
- **circle**: Pulses scale and opacity

**Usage:**
```jsx
import AnimatedShape from './ui/AnimatedShape';

// In background container
<div className="absolute inset-0 pointer-events-none opacity-20">
  <AnimatedShape type="square" />
  <AnimatedShape type="diamond" />
  <AnimatedShape type="triangle" />
  <AnimatedShape type="circle" />
</div>

// Custom opacity
<AnimatedShape type="circle" className="opacity-50" />
```

---

## Section Components

### Hero
**Path:** `src/components/Hero.jsx`

Full-screen hero section with background image, title, description, and CTA buttons.

**Features:**
- DaisyUI hero component
- Background image with overlay
- Staggered animations (staggerContainer, fadeInUp)
- Two CTA buttons (primary + outline)
- Responsive text sizing

**Data:**
- Uses Button component
- Background image from assets

---

### Navbar
**Path:** `src/components/Navbar.jsx`

Animated navbar with scroll-based effects (transparent → solid background).

**Features:**
- Scroll-based transformations (width, position, colors)
- useScroll + useTransform hooks
- useMotionValueEvent for state tracking
- Responsive mobile menu (DaisyUI dropdown)
- Logo integration
- Motion-animated text colors

**States:**
- Initial (top): Semi-transparent dark, white text
- Scrolled: Solid white, dark text

---

### Features
**Path:** `src/components/Features.jsx`

Grid of feature cards showcasing restaurant services.

**Features:**
- Uses SectionHeader component
- Uses FeatureCard component
- Data separation (features array)
- Stagger animations
- 3-column grid (responsive)

**Data:**
```jsx
const features = [
  { icon, title, description, borderColor, iconColor },
  // ...
];
```

---

### MenuPreview
**Path:** `src/components/MenuPreview.jsx`

Grid of dish cards with CTA button to see full menu.

**Features:**
- Uses SectionHeader component
- Uses DishCard component
- Uses Button component
- Data separation (dishes array)
- 3-column grid (responsive)

**Data:**
```jsx
const dishes = [
  { name, description, image },
  // ...
];
```

---

### Footer
**Path:** `src/components/Footer.jsx`

Footer with contact info, social links, and animated background shapes.

**Features:**
- Uses AnimatedShape component
- Local subcomponents (InfoCard, SocialLink)
- Brand section with gradient divider
- 3-column info grid
- Social media links

**Subcomponents (Local):**
- `InfoCard` - Contact info card with icon
- `SocialLink` - Social media link button

---

## Local Subcomponents

Some components have **local subcomponents** that are only used within that component.

### When to Keep Local
- Used only in one parent component
- Tightly coupled to parent logic
- Unlikely to be reused elsewhere

### Examples
- `StarRating` in `DishCard.jsx`
- `InfoCard` in `Footer.jsx`
- `SocialLink` in `Footer.jsx`

### When to Extract to ui/
- Used in 2+ different components
- Has reusable logic/styling
- Could be useful in future sections

**Rule:** If a UI element is used more than twice across different components, extract it to `ui/`.

---

## DaisyUI Usage

DaisyUI is the **primary UI layer**.  
Whenever DaisyUI provides a component, it must be used.

### DaisyUI Components Used
- `btn` - Buttons
- `card` - Cards
- `navbar` - Navigation bar
- `hero` - Hero sections
- `dropdown` - Dropdown menus
- `menu` - Navigation menus
- `mockup-window` - Window mockups

### DaisyUI Classes
- `btn-primary`, `btn-secondary`, `btn-outline`
- `btn-sm`, `btn-md`, `btn-lg`, `btn-wide`
- `card-body`, `card-title`
- `hero-overlay`, `hero-content`

**Never recreate these from scratch.** Always use DaisyUI.

---

## Component Creation Checklist

When creating a new component:

### 1. Check DaisyUI First
- [ ] Does DaisyUI have this component?
- [ ] Can I use DaisyUI with minor customization?

### 2. Check Existing Components
- [ ] Does a similar component exist in `ui/`?
- [ ] Can I extend an existing component?

### 3. Plan Component Type
- [ ] Is this an Atom, Molecule, or Section?
- [ ] Will it be reused in multiple places?

### 4. Define Props
- [ ] What props are required?
- [ ] What props are optional with defaults?
- [ ] Should it spread native props?

### 5. Add Animations
- [ ] Does it need entrance animations?
- [ ] Should it use shared variants from `animations.js`?
- [ ] Does it need hover effects?

### 6. Test Responsiveness
- [ ] Does it work on mobile?
- [ ] Does it work on tablet?
- [ ] Does it work on desktop?

---

## Reuse Rule

**If a UI element is used more than twice, it must become a component.**

This keeps the codebase DRY (Don't Repeat Yourself).

### Examples

❌ **Bad:** Repeating button markup
```jsx
<button className="btn btn-primary btn-lg">Click 1</button>
<button className="btn btn-primary btn-lg">Click 2</button>
<button className="btn btn-primary btn-lg">Click 3</button>
```

✅ **Good:** Reusable Button component
```jsx
<Button size="lg">Click 1</Button>
<Button size="lg">Click 2</Button>
<Button size="lg">Click 3</Button>
```

---

## Props Best Practices

### 1. Use Descriptive Names
```jsx
// ✅ Good
<FeatureCard title="..." description="..." />

// ❌ Bad
<FeatureCard text1="..." text2="..." />
```

### 2. Provide Defaults
```jsx
function Button({ variant = 'primary', size = 'md' }) {
  // ...
}
```

### 3. Spread Native Props
```jsx
function Button({ children, className, ...props }) {
  return (
    <button className={`btn ${className}`} {...props}>
      {children}
    </button>
  );
}
```

### 4. Accept className for Overrides
```jsx
// Allows custom styling
<Button className="mt-4 w-full">Custom</Button>
```

### 5. Use children for Content
```jsx
<Card>
  <div className="card-body">
    {/* Any content */}
  </div>
</Card>
```

---

## Summary

✅ **DO:**
- Use DaisyUI components when available
- Create small, focused components
- Separate atoms, molecules, and sections
- Use props for configuration
- Add animations with Motion
- Spread native props
- Keep local subcomponents when appropriate
- Follow the reuse rule

❌ **DON'T:**
- Recreate DaisyUI components
- Create monolithic components
- Hardcode values that should be props
- Mix data with UI components
- Forget responsive design
- Skip animations
- Extract every tiny piece (keep some local)