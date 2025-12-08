# Animation Guidelines

## Library

The project uses **Motion** (Framer Motion v12) for all animations.

**Import:**
```jsx
import { motion } from "motion/react";
```

## Animation Utilities

Shared animation variants are stored in `src/utils/animations.js`:

```js
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};
```

**Usage:**
```jsx
import { fadeInUp, staggerContainer } from '../utils/animations';

<motion.div
  initial="hidden"
  animate="visible"
  variants={staggerContainer}
>
  <motion.h1 variants={fadeInUp}>Title</motion.h1>
  <motion.p variants={fadeInUp}>Text</motion.p>
</motion.div>
```

## Animation Patterns

### 1. Viewport Triggered Animations

Use `whileInView` for animations that trigger when elements enter the viewport:

```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.2 }}
>
  {/* content */}
</motion.div>
```

**Options:**
- `viewport={{ once: true }}` - Animate only once (recommended for performance)
- `transition={{ delay: 0.2 }}` - Delay animation
- `transition={{ duration: 0.6 }}` - Animation duration

**Example from MenuPreview.jsx:**
```jsx
<motion.h2 
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="text-4xl font-bold mb-6"
>
  Découvrez Nos Plats Signature
</motion.h2>
```

### 2. Scroll-Based Animations

Use `useScroll` and `useTransform` for scroll-based effects:

```jsx
import { useScroll, useTransform } from "motion/react";

const { scrollY } = useScroll();
const opacity = useTransform(scrollY, [0, 100], [1, 0]);
const width = useTransform(scrollY, [0, 100], ["85%", "100%"]);

<motion.div style={{ opacity, width }}>
  {/* content */}
</motion.div>
```

**Common transformations:**
- Opacity: `[0, 100], [1, 0]` - Fade out on scroll
- Size: `[0, 100], ["85%", "100%"]` - Expand on scroll
- Position: `[0, 100], ["1.5rem", "0rem"]` - Move on scroll
- Border radius: `[0, 100], ["2rem", "0rem"]` - Straighten on scroll

**Example from Navbar.jsx:**
```jsx
const { scrollY } = useScroll();
const backgroundColor = useTransform(
  scrollY, 
  [0, 100], 
  ["rgba(26, 26, 26, 0.5)", "rgba(255, 255, 255, 0.95)"]
);

<motion.div style={{ backgroundColor }}>
  {/* navbar content */}
</motion.div>
```

### 3. Hover Animations

Use `whileHover` and `whileTap` for interactive hover effects:

```jsx
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  {/* content */}
</motion.div>
```

**Common hover patterns:**
- Scale up: `whileHover={{ scale: 1.05 }}`
- Scale down on click: `whileTap={{ scale: 0.95 }}`
- Lift up: `whileHover={{ y: -8 }}`
- Rotate: `whileHover={{ rotate: 5 }}`

**Example from Button.jsx:**
```jsx
<motion.button 
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className={classes}
>
  {children}
</motion.button>
```

### 4. Loop Animations

For continuous animations (background shapes, decorative elements):

```jsx
<motion.div
  animate={{ 
    rotate: 360,
    y: [0, -30, 0],
    x: [0, 20, 0]
  }}
  transition={{ 
    duration: 20, 
    repeat: Infinity, 
    ease: "linear" 
  }}
/>
```

**Common loop patterns:**
- Rotation: `rotate: 360` with `repeat: Infinity`
- Float: `y: [0, -30, 0]` (array creates keyframes)
- Pulse: `scale: [1, 1.2, 1]`
- Fade: `opacity: [0.3, 0.6, 0.3]`

**Example from AnimatedShape.jsx:**
```jsx
<motion.div
  animate={{ 
    rotate: 360,
    y: [0, -30, 0],
    x: [0, 20, 0]
  }}
  transition={{ 
    duration: 20, 
    repeat: Infinity, 
    ease: "linear" 
  }}
  className="absolute top-10 left-10 w-24 h-24 border-2 border-primary/30"
/>
```

### 5. Stagger Animations

Animate children with a delay between each:

```jsx
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={staggerContainer}
>
  {items.map((item, index) => (
    <motion.div key={index} variants={fadeInUp}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

**Example from Features.jsx:**
```jsx
import { staggerContainer, fadeInUp } from "../utils/animations";

<motion.div 
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={staggerContainer}
  className="grid grid-cols-1 md:grid-cols-3 gap-8"
>
  {features.map((feature, index) => (
    <motion.div key={index} variants={fadeInUp}>
      <FeatureCard {...feature} />
    </motion.div>
  ))}
</motion.div>
```

### 6. Custom Delay (Index-Based)

Add custom delays based on item index:

```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: index * 0.2 }}
>
  {/* content */}
</motion.div>
```

**Example from DishCard.jsx:**
```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: index * 0.2 }}
>
  <DishCard {...dish} />
</motion.div>
```

## Motion Event Listeners

Use `useMotionValueEvent` to react to motion value changes:

```jsx
import { useScroll, useMotionValueEvent } from "motion/react";

const { scrollY } = useScroll();
const [isScrolled, setIsScrolled] = useState(false);

useMotionValueEvent(scrollY, "change", (latest) => {
  setIsScrolled(latest > 50);
});
```

**Example from Navbar.jsx:**
```jsx
const { scrollY } = useScroll();
const [isScrolled, setIsScrolled] = useState(false);

useMotionValueEvent(scrollY, "change", (latest) => {
  setIsScrolled(latest > 50);
});
```

## Best Practices

### 1. Performance
- ✅ Use `viewport={{ once: true }}` when possible to avoid re-renders
- ✅ Prefer `transform` and `opacity` for better performance
- ✅ Avoid animating `width`, `height`, `top`, `left` (use `scale` instead)
- ✅ Use `will-change` CSS sparingly (Motion handles this automatically)

### 2. Consistency
- ✅ Use the shared variants from `animations.js`
- ✅ Keep animation durations consistent:
  - Quick: `0.3s`
  - Smooth: `0.6s`
  - Slow: `1s+`
- ✅ Use the same easing functions:
  - Default: `"easeOut"`
  - Smooth: `"easeInOut"`
  - Linear: `"linear"` (for loops)

### 3. Timing
- Stagger children by `0.2s`
- Delay viewport animations by index: `delay: index * 0.2`
- Keep loop animations slow (10-20s duration)
- Hover animations should be instant (no delay)

### 4. Accessibility
- Respect `prefers-reduced-motion` (Motion handles this automatically)
- Don't animate critical content (navigation, forms)
- Keep animations subtle and purposeful

## Common Variants Library

Add these to `src/utils/animations.js` as needed:

```js
// Existing
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Additional suggestions
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};
```

## Component Examples

### Section Header with Animation
```jsx
<SectionHeader 
  title="My Title"
  subtitle="My subtitle"
/>
// SectionHeader internally uses fadeInUp variants
```

### Card with Hover
```jsx
<Card hoverable>
  {/* Automatically adds hover scale effect */}
</Card>
```

### Custom Viewport Animation
```jsx
<motion.div
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, ease: "easeOut" }}
>
  {/* content */}
</motion.div>
```

### Image Hover Zoom
```jsx
<div className="overflow-hidden group">
  <img 
    className="group-hover:scale-110 transition-transform duration-700" 
    src={image} 
    alt={alt}
  />
</div>
```

## Debugging Tips

1. **Animation not working?**
   - Check if element is wrapped in `<motion.div>` not `<div>`
   - Verify `initial` and `animate` props are set
   - Check if variants are imported correctly

2. **Animation too fast/slow?**
   - Add `transition={{ duration: 0.6 }}` to control speed
   - Check `staggerChildren` value in container variants

3. **Scroll animation not triggering?**
   - Ensure `viewport={{ once: true }}` is set
   - Check if element is in viewport on load
   - Verify `whileInView` is used (not `animate`)

4. **Performance issues?**
   - Use `viewport={{ once: true }}` to prevent re-animations
   - Avoid animating layout properties
   - Reduce number of simultaneous animations