# Data Separation Guidelines

## Philosophy

**Separate data from UI components.**

This improves:
- **Maintainability** - Easy to update content
- **Testability** - Data can be mocked/tested independently
- **Readability** - Component logic is clearer
- **Scalability** - Easy to move data to API/CMS

## The Problem

### ❌ Bad: Data mixed with UI

```jsx
export default function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <FeatureCard 
        icon={ChefHat} 
        title="Cuisine Raffinée" 
        description="Des plats préparés avec passion par nos chefs étoilés, utilisant des produits locaux et de saison."
        borderColor="border-primary"
        iconColor="text-primary"
      />
      <FeatureCard 
        icon={Utensils} 
        title="Ambiance Unique" 
        description="Un cadre élégant et chaleureux, parfait pour vos dîners romantiques ou repas d'affaires."
        borderColor="border-secondary"
        iconColor="text-secondary"
      />
      <FeatureCard 
        icon={Coffee} 
        title="Vins & Spiritueux" 
        description="Une sélection rigoureuse des meilleurs crus pour accompagner parfaitement vos mets."
        borderColor="border-accent"
        iconColor="text-accent"
      />
    </div>
  );
}
```

**Problems:**
- Verbose and repetitive JSX
- Hard to see component structure
- Difficult to update content
- Cannot reuse data elsewhere
- Harder to internationalize later

### ✅ Good: Data separated

```jsx
const features = [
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

export default function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <FeatureCard key={index} {...feature} />
      ))}
    </div>
  );
}
```

**Benefits:**
- Clean, readable JSX
- Easy to add/remove items
- Data can be moved to separate file
- Component structure is obvious
- Easy to iterate and transform

## Pattern

### 1. Define data at the top of the file

```jsx
import { ChefHat, Utensils, Coffee } from "lucide-react";

const features = [
  {
    icon: ChefHat,
    title: "Cuisine Raffinée",
    description: "...",
  },
  // ...
];

export default function Features() {
  // Component logic
}
```

### 2. Use array.map() to render

```jsx
{features.map((feature, index) => (
  <FeatureCard key={index} {...feature} />
))}
```

### 3. Spread props for cleaner code

```jsx
// ✅ Clean
<FeatureCard {...feature} />

// ❌ Verbose
<FeatureCard 
  icon={feature.icon}
  title={feature.title}
  description={feature.description}
  borderColor={feature.borderColor}
  iconColor={feature.iconColor}
/>
```

### 4. Add computed props when needed

```jsx
{features.map((feature, index) => (
  <FeatureCard 
    key={index} 
    {...feature} 
    index={index}
    isFirst={index === 0}
    isLast={index === features.length - 1}
  />
))}
```

## Advanced: Separate Data Files

For larger datasets, move data to separate files:

### Create data file

```js
// src/data/features.js
import { ChefHat, Utensils, Coffee } from "lucide-react";

export const features = [
  {
    icon: ChefHat,
    title: "Cuisine Raffinée",
    description: "Des plats préparés avec passion...",
    borderColor: "border-primary",
    iconColor: "text-primary"
  },
  // ...
];
```

### Import in component

```jsx
// src/components/Features.jsx
import { features } from '../data/features';

export default function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <FeatureCard key={index} {...feature} />
      ))}
    </div>
  );
}
```

**When to create separate data files:**
- Dataset has 5+ items
- Data is reused in multiple components
- Data might come from API later
- Preparing for i18n (internationalization)

## Examples from Project

### Features Section
**File:** `src/components/Features.jsx`

```jsx
const features = [
  {
    icon: ChefHat,
    title: "Cuisine Raffinée",
    description: "Des plats préparés avec passion par nos chefs étoilés...",
    borderColor: "border-primary",
    iconColor: "text-primary"
  },
  // ...
];
```

**Rendered with:**
```jsx
{features.map((feature, index) => (
  <FeatureCard key={index} {...feature} />
))}
```

### Menu Preview Section
**File:** `src/components/MenuPreview.jsx`

```jsx
const dishes = [
  {
    name: "Filet de Bœuf Rossini",
    description: "Tendre filet de bœuf, foie gras poêlé, sauce truffe.",
    image: "https://..."
  },
  // ...
];
```

**Rendered with:**
```jsx
{dishes.map((dish, index) => (
  <DishCard 
    key={index} 
    {...dish} 
    index={index}
  />
))}
```

## Best Practices

### 1. Always use `key` prop
```jsx
// ✅ Good
{items.map((item, index) => (
  <Card key={index} {...item} />
))}

// ❌ Bad - Missing key
{items.map((item) => (
  <Card {...item} />
))}
```

**Note:** Use `index` as key only when:
- Items don't have unique IDs
- List order doesn't change
- Items aren't added/removed dynamically

For dynamic lists, use unique IDs:
```jsx
{items.map((item) => (
  <Card key={item.id} {...item} />
))}
```

### 2. Keep data structure consistent

All objects in array should have same shape:

```jsx
// ✅ Good
const items = [
  { id: 1, title: "A", description: "..." },
  { id: 2, title: "B", description: "..." },
  { id: 3, title: "C", description: "..." },
];

// ❌ Bad - Inconsistent structure
const items = [
  { id: 1, title: "A", description: "..." },
  { id: 2, name: "B", desc: "..." }, // Different keys!
  { id: 3, title: "C" }, // Missing description!
];
```

### 3. Use meaningful variable names

```jsx
// ✅ Good
const features = [...];
const dishes = [...];
const testimonials = [...];

// ❌ Bad
const items = [...];
const data = [...];
const list = [...];
```

### 4. Add TypeScript-style comments for clarity

```jsx
const features = [
  {
    icon: ChefHat,        // Lucide icon component
    title: "...",         // Main heading
    description: "...",   // Body text
    borderColor: "...",   // Tailwind border class
    iconColor: "...",     // Tailwind text color class
  },
];
```

### 5. Group related data

```jsx
// ✅ Good - Grouped by section
const heroData = { /* ... */ };
const features = [ /* ... */ ];
const dishes = [ /* ... */ ];

// ❌ Bad - All mixed together
const data = {
  hero: { /* ... */ },
  features: [ /* ... */ ],
  dishes: [ /* ... */ ],
};
```

## Future-Proofing

### Preparing for CMS/API

Structure your data as if it's coming from an API:

```jsx
// Current: Static data
const dishes = [
  {
    name: "Filet de Bœuf Rossini",
    description: "...",
    image: "https://..."
  },
];

// Future: API data
const [dishes, setDishes] = useState([]);

useEffect(() => {
  fetch('/api/dishes')
    .then(res => res.json())
    .then(data => setDishes(data));
}, []);
```

The component JSX stays the same!

### Preparing for i18n

Structure data for easy translation:

```jsx
// Current
const features = [
  {
    title: "Cuisine Raffinée",
    description: "Des plats préparés...",
  },
];

// Future with i18n
const features = [
  {
    titleKey: "features.cuisine.title",
    descriptionKey: "features.cuisine.description",
  },
];

// Render
<h2>{t(feature.titleKey)}</h2>
```

## Summary

✅ **DO:**
- Extract data into arrays of objects
- Define data at top of file (or separate file)
- Use `.map()` to render lists
- Spread props with `{...object}`
- Use consistent object shapes
- Add `key` prop to list items

❌ **DON'T:**
- Hardcode repeated JSX
- Mix data with component logic
- Create separate components for each item
- Forget the `key` prop
- Use inconsistent data structures