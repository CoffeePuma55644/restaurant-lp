import React from 'react';
import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import ExperienceStep from "./ui/ExperienceStep";
import { experienceFlow } from "../data/content";

export default function Experience() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-100">
      <div className="max-w-5xl mx-auto">
        <SectionHeader 
          title="Votre Expérience Élégance"
          subtitle="Un voyage gastronomique de cinq moments inoubliables"
        />

        <div className="space-y-8 lg:space-y-12">
          {experienceFlow.map((item, index) => (
            <ExperienceStep 
              key={index}
              {...item}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16 pt-12 border-t border-base-300"
        >
          <p className="text-lg text-base-content/70 mb-6">
            Prêt à vivre cette expérience magique ?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-primary btn-lg px-12"
          >
            Réserver Maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
