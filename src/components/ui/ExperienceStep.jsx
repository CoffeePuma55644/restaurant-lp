import React from "react";
import { motion } from "motion/react";

export default function ExperienceStep({ step, title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex gap-6"
    >
      {/* Step Number */}
      <div className="flex-shrink-0">
        <motion.div
          whileHover={{ scale: 1.2, rotate: 10 }}
          className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold text-xl shadow-lg"
        >
          {step}
        </motion.div>
      </div>

      {/* Content */}
      <motion.div 
        className="flex-1 pt-2"
        whileHover={{ x: 8 }}
      >
        <h3 className="text-xl font-bold text-base-content mb-2">{title}</h3>
        <p className="text-base-content/70 leading-relaxed">{description}</p>
      </motion.div>
    </motion.div>
  );
}
