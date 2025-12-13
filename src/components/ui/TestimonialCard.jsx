import React from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";

export default function TestimonialCard({ name, role, content, rating, image, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="card bg-gradient-to-br from-base-100 to-base-200 shadow-xl border-t-2 border-primary/30 backdrop-blur-sm"
    >
      <div className="card-body">
        {/* Rating Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} size={18} className="fill-primary text-primary" />
          ))}
        </div>

        {/* Quote */}
        <blockquote className="text-lg font-light italic text-base-content/80 mb-6">
          "{content}"
        </blockquote>

        {/* Author */}
        <div className="flex items-center gap-4 pt-4 border-t border-base-300">
          <img 
            src={image} 
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-base-content">{name}</p>
            <p className="text-sm text-base-content/60">{role}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
