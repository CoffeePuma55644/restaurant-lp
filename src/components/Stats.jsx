import React from 'react';
import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import StatCard from "./ui/StatCard";
import { stats } from "../data/content";

export default function Stats() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-gradient-to-r from-base-200 via-base-100 to-base-200">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="Nos Chiffres Parlent"
          subtitle="Une histoire d'excellence et de passion depuis plus de 15 ans"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} delay={index * 0.15} />
          ))}
        </div>
      </div>
    </section>
  );
}
