import React from 'react';
import { motion } from "motion/react";
import { staggerContainer } from "../utils/animations";
import SectionHeader from "./ui/SectionHeader";
import FeatureCard from "./ui/FeatureCard";
import { features } from "../data/content";

export default function Features() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-200">
      <SectionHeader title="Nos Services Exclusifs" />

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </motion.div>
    </section>
  );
}
