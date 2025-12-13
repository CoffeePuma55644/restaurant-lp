import React from "react";
import { motion } from "motion/react";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  className = "",
  ...props
}) {
  const sizeClasses = {
    sm: "btn-sm",
    md: "btn-md",
    lg: "btn-lg",
    wide: "btn-wide",
  };

  const variantClasses = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    outline: "btn-outline btn-secondary",
    ghost: "btn-ghost",
    circle: "btn-circle",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`btn ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === "left" && <Icon size={20} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={20} />}
    </motion.button>
  );
}
