import React from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";

export default function DishCard({ 
  name, 
  description, 
  image, 
  rating = 5,
  delay = 0,
  ...props 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      {...props}
    >
      <div className="mockup-window border bg-base-300 border-base-300 shadow-xl hover:shadow-2xl transition-shadow duration-300">
        <div className="bg-base-200 relative h-64 overflow-hidden group">
          <img 
            src={image} 
            alt={name} 
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
        </div>
        <div className="p-6 bg-base-100">
          <div className="flex items-center gap-2 mb-2">
            {[...Array(rating)].map((_, i) => (
              <Star key={i} className="text-primary fill-primary" size={16} />
            ))}
          </div>
          <h3 className="text-xl font-bold mb-2">{name}</h3>
          <p className="opacity-70 text-sm">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
