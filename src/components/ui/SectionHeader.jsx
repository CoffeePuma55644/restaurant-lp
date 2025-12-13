import React from "react";
import { motion } from "motion/react";

export default function SectionHeader({ 
  title, 
  subtitle,
  delay = 0,
  className = "" 
}) {
  return (
    <div className={`text-center mb-16 ${className}`}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl lg:text-4xl font-bold mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.2 }}
          className="text-lg opacity-80 max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
      <div className="h-1 w-20 bg-primary mx-auto mt-4"></div>
    </div>
  );
}
