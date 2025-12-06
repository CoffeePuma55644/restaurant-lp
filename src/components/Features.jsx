import React from 'react';
import { motion } from "motion/react";
import { ChefHat, Utensils, Coffee } from "lucide-react";
import { fadeInUp, staggerContainer } from "../utils/animations";

export default function Features() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-200">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4">Nos Services Exclusifs</h2>
        <div className="h-1 w-20 bg-primary mx-auto"></div>
      </div>

      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {/* Card 1 */}
        <motion.div variants={fadeInUp} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-primary">
          <div className="card-body items-center text-center">
            <div className="p-4 bg-base-200 rounded-full mb-4 text-primary">
              <ChefHat size={32} />
            </div>
            <h2 className="card-title">Cuisine Raffinée</h2>
            <p>Des plats préparés avec passion par nos chefs étoilés, utilisant des produits locaux et de saison.</p>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div variants={fadeInUp} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-secondary">
          <div className="card-body items-center text-center">
            <div className="p-4 bg-base-200 rounded-full mb-4 text-secondary">
              <Utensils size={32} />
            </div>
            <h2 className="card-title">Ambiance Unique</h2>
            <p>Un cadre élégant et chaleureux, parfait pour vos dîners romantiques ou repas d'affaires.</p>
          </div>
        </motion.div>

        {/* Card 3 */}
        <motion.div variants={fadeInUp} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-accent">
          <div className="card-body items-center text-center">
            <div className="p-4 bg-base-200 rounded-full mb-4 text-accent">
              <Coffee size={32} />
            </div>
            <h2 className="card-title">Vins & Spiritueux</h2>
            <p>Une sélection rigoureuse des meilleurs crus pour accompagner parfaitement vos mets.</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
