import React from "react";
import { motion } from "motion/react";

export default function StatCard({ number, label, icon: Icon, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="text-center"
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="inline-block mb-4"
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <Icon className="text-primary" size={32} />
        </div>
      </motion.div>
      <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
        {number}
      </div>
      <p className="text-base-content/70 text-lg">{label}</p>
    </motion.div>
  );
}
