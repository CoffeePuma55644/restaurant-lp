# Design System

## Theme

The project uses a **custom DaisyUI theme** named `restaurant`.
This theme must be applied at the root level:

```jsx
<div data-theme="restaurant">
  {/* Your app */}
</div>
```

The theme is configured in `tailwind.config.js` and applied in `App.jsx`.

## Colors

### DaisyUI Theme Colors
Use DaisyUI semantic color classes:
- `primary` - Main brand color (orange)
- `secondary` - Secondary brand color
- `accent` - Accent color
- `neutral` - Neutral/dark backgrounds
- `base-100`, `base-200`, `base-300` - Background levels
- `info`, `success`, `warning`, `error` - Status colors

**Examples:**
```jsx
<button className="btn btn-primary">Primary Button</button>
<div className="bg-base-200 text-neutral-content">Dark section</div>
```

### Custom Colors
Custom colors are defined in `tailwind.config.js`:

```js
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
}
```

**Usage:** 
```jsx
<div className="text-orange-vif bg-blanc-doux">
  Custom colored content
</div>
```

**When to use:**
- Use DaisyUI theme colors for UI consistency
- Use custom colors for specific brand requirements

## Spacing

Use **Tailwind spacing scale**:
- Padding: `px-4`, `py-8`, `p-6`
- Margin: `mx-auto`, `mb-4`, `mt-8`
- Gap: `gap-4`, `gap-8`

**Common values:**
- Small: `4` (1rem / 16px)
- Medium: `8` (2rem / 32px)
- Large: `16` (4rem / 64px)
- Extra Large: `20` (5rem / 80px)

**Section spacing:**
- Standard section padding: `py-20 px-4 lg:px-8`
- Container max width: `max-w-7xl mx-auto`

## Typography

### Font Family
Default: **Inter** (sans-serif)

Defined in `tailwind.config.js`:
```js
fontFamily: {
  sans: ["Inter", "sans-serif"],
}
```

### Text Sizes
- `text-xs` - Extra small (0.75rem)
- `text-sm` - Small (0.875rem)
- `text-base` - Base (1rem / 16px)
- `text-lg` - Large (1.125rem)
- `text-xl` - Extra large (1.25rem)
- `text-2xl` - 2X large (1.5rem)
- `text-3xl` - 3X large (1.875rem)
- `text-4xl` - 4X large (2.25rem)
- `text-5xl` - 5X large (3rem)
- `text-7xl` - 7X large (4.5rem)

### Font Weights
- `font-normal` - 400
- `font-medium` - 500
- `font-bold` - 700

### Typography Consistency
- **Page titles**: `text-5xl lg:text-7xl font-bold`
- **Section titles**: `text-3xl lg:text-4xl font-bold`
- **Card titles**: `text-xl font-bold`
- **Body text**: `text-lg opacity-80`
- **Small text**: `text-sm opacity-70`

### Text Utilities
- `opacity-90`, `opacity-80`, `opacity-70` - For secondary text
- `tracking-widest`, `tracking-wider` - For brand text
- `leading-tight` - For headings
- `uppercase` - For labels

## Components

All UI elements must be either:
1. **DaisyUI components** (preferred)
2. **Custom components** in `/src/components/ui/`

### DaisyUI Components Used
- `btn` - Buttons
- `card` - Cards
- `navbar` - Navigation bar
- `hero` - Hero sections
- `dropdown` - Dropdown menus
- `mockup-window` - Window mockups
- `menu` - Navigation menus

**Never recreate these from scratch.** Always use DaisyUI classes.

### Custom Components
See `Components.md` for the full inventory.

Custom components are created only when:
- DaisyUI doesn't provide the component
- Specific reusable patterns emerge
- Animation requirements are complex

## Layout

### Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  {/* items */}
</div>
```

**Common patterns:**
- Mobile: `grid-cols-1`
- Tablet: `md:grid-cols-2` or `md:grid-cols-3`
- Desktop: `lg:grid-cols-3` or `lg:grid-cols-4`

### Flex
```jsx
<div className="flex items-center justify-center gap-4">
  {/* items */}
</div>
```

**Common patterns:**
- Center content: `flex items-center justify-center`
- Space between: `flex justify-between`
- Column layout: `flex flex-col`
- Responsive: `flex flex-col lg:flex-row`

**Rule:** No inline hard-coded layout hacks. Use Tailwind grid/flex utilities.

## Buttons

### Variants
- **Primary action:** `btn-primary`
- **Secondary action:** `btn-secondary`
- **Outline:** `btn-outline`
- **Ghost:** `btn-ghost` (transparent)
- **Circle:** `btn-circle` (for icons)

### Sizes
- `btn-sm` - Small
- `btn-md` - Medium (default)
- `btn-lg` - Large
- `btn-wide` - Wide (extra horizontal padding)

### Modifiers
- `border-none` - Remove border
- `text-white` - Force white text

### Examples
```jsx
<Button variant="primary" size="lg">
  Click me
</Button>

<button className="btn btn-primary btn-lg">
  Découvrir le Menu
</button>

<button className="btn btn-outline btn-secondary btn-lg text-white">
  Réserver une Table
</button>
```

Buttons must come from either:
- DaisyUI classes directly
- The custom `Button` component (`src/components/ui/Button.jsx`)

## Shadows & Borders

### Shadows
- `shadow-xl` - Large shadow (default for cards)
- `shadow-2xl` - Extra large shadow (hover states)
- `shadow-lg` - Medium shadow (navbar)

### Borders
- `border` - Default border
- `border-2`, `border-4` - Thicker borders
- `border-t-4` - Top border only (feature cards)
- `rounded-xl`, `rounded-2xl`, `rounded-full` - Border radius

## Overlays & Backdrops

### Hero Overlay
```jsx
<div className="hero-overlay bg-neutral/80"></div>
```

### Backdrop Blur
```jsx
<div className="backdrop-blur-md"></div>
```

**Common pattern (Navbar):**
```jsx
className="backdrop-blur-md bg-white/95"
```

## Opacity & Transparency

- `/80` - 80% opacity (e.g., `bg-neutral/80`)
- `/50` - 50% opacity
- `/20` - 20% opacity
- `/10` - 10% opacity

**Used for:**
- Overlays: `bg-black/20`
- Backgrounds: `bg-primary/10`
- Text: `opacity-70`, `opacity-80`

## Transitions & Hover States

### Transitions
```jsx
className="transition-all duration-300"
className="transition-shadow duration-300"
className="transition-colors duration-500"
className="transition-transform duration-700"
```

### Hover States
```jsx
className="hover:shadow-2xl hover:-translate-y-2"
className="hover:bg-white/10 hover:text-primary"
className="hover:scale-110"
```

**Pattern for cards:**
```jsx
className="card shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
```

## Responsive Design

### Breakpoints
- `sm:` - 640px and up
- `md:` - 768px and up
- `lg:` - 1024px and up
- `xl:` - 1280px and up

### Common Responsive Patterns
```jsx
// Text size
className="text-5xl lg:text-7xl"

// Grid columns
className="grid grid-cols-1 md:grid-cols-3"

// Padding
className="px-4 lg:px-8"

// Hide/show
className="hidden lg:flex"
className="lg:hidden"
```

## Best Practices

1. **Use DaisyUI theme colors** instead of custom colors when possible
2. **Keep spacing consistent** - Use the standard scale (4, 8, 16, 20)
3. **Follow typography hierarchy** - Don't create random text sizes
4. **Use semantic color names** - `btn-primary` not `btn-orange`
5. **Maintain responsive patterns** - Always test mobile, tablet, desktop
6. **Group related classes** - Layout → Spacing → Colors → Typography → Effects
7. **Avoid inline styles** - Use Tailwind utilities instead
8. **Reuse patterns** - If you write the same classes twice, create a component