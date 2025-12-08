import React from "react";
import { motion } from "motion/react";

export default function AnimatedShape({ 
  type = "square", 
  position = { top: "10%", left: "10%" },
  size = 24,
  color = "border-primary/30",
  animation = "rotate",
  ...props
}) {
  const shapeClasses = {
    square: `w-${size} h-${size} border-2 ${color} rounded-xl`,
    diamond: `w-${size} h-${size} bg-secondary/20 blur-sm`,
    triangle: `w-${size * 1.5} h-${size * 1.5} bg-accent/10`,
    circle: `w-${size} h-${size} rounded-full border ${color.replace('/30', '/20')}`,
  };

  const animations = {
    rotate: {
      rotate: 360,
      y: [0, -30, 0],
      x: [0, 20, 0],
      transition: { duration: 20, repeat: Infinity, ease: "linear" },
    },
    scale: {
      rotate: [45, 225, 45],
      scale: [1, 1.2, 1],
      transition: { duration: 15, repeat: Infinity, ease: "easeInOut" },
    },
    float: {
      y: [0, 40, 0],
      rotate: [-10, 10, -10],
      transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
    },
    pulse: {
      scale: [1, 1.5, 1],
      opacity: [0.3, 0.6, 0.3],
      transition: { duration: 8, repeat: Infinity, ease: "easeInOut" },
    },
  };

  const triangleStyle = type === "triangle" 
    ? { clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }
    : {};

  return (
    <motion.div
      animate={animations[animation]}
      className={`absolute ${shapeClasses[type]}`}
      style={{ 
        top: position.top, 
        left: position.left,
        right: position.right,
        bottom: position.bottom,
        ...triangleStyle 
      }}
      {...props}
    />
  );
}
