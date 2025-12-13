import React from "react";
import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import { chefStory } from "../data/content";
import { Check } from "lucide-react";

export default function ChefStory() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-100">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          title="Rencontrez Notre Chef"
          subtitle="L'âme et le cœur de notre cuisine"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={chefStory.image}
                alt={chefStory.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <motion.h3 className="text-4xl font-bold text-base-content mb-2">
                {chefStory.name}
              </motion.h3>
              <p className="text-lg text-primary font-semibold">
                {chefStory.title}
              </p>
            </div>

            <p className="text-lg text-base-content/80 leading-relaxed">
              {chefStory.description}
            </p>

            {/* Highlights */}
            <div className="space-y-3 pt-4">
              {chefStory.highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <Check className="text-secondary flex-shrink-0" size={24} />
                  <span className="text-base-content/80">{highlight}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn btn-primary btn-lg mt-8"
            >
              Réserver une Table
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
