import React from "react";
import { motion } from "motion/react";

export default function Card({ 
  children, 
  hoverable = false, 
  className = "",
  ...props 
}) {
  const hoverProps = hoverable
    ? {
        whileHover: { scale: 1.02, y: -8 },
        transition: { duration: 0.3 },
      }
    : {};

  return (
    <motion.div
      className={`card bg-base-100 shadow-xl ${className}`}
      {...hoverProps}
      {...props}
    >
      {children}
    </motion.div>
  );
}
