import React from 'react';
import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import TestimonialCard from "./ui/TestimonialCard";
import { testimonials } from "../data/content";
import { staggerContainer } from "../utils/animations";

export default function Testimonials() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-100">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="Ce que Disent Nos Clients"
          subtitle="Des avis de connaisseurs qui partagent notre passion pour l'excellence gastronomique"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} delay={index * 0.2} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
