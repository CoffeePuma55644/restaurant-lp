import React from "react";
import { motion } from "motion/react";

export default function GalleryImage({ image, alt, title, delay = 0, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? -2 : 2 }}
      className={`relative overflow-hidden rounded-xl shadow-xl ${
        index === 0 || index === 4 ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
    >
      <div className="relative h-72 lg:h-full overflow-hidden">
        <img 
          src={image}
          alt={alt}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <h3 className="text-white text-xl font-bold">{title}</h3>
        </div>
      </div>
    </motion.div>
  );
}
