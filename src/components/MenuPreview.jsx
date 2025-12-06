import React from 'react';
import { motion } from "motion/react";
import { Star, ArrowRight } from "lucide-react";

export default function MenuPreview() {
  return (
    <section className="py-20 px-4 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <h2 className="text-4xl font-bold mb-6">Découvrez Nos Plats Signature</h2>
          <p className="mb-6 text-lg opacity-80">
            Laissez-vous tenter par notre sélection de plats signatures, créés pour éveiller vos sens. 
            Chaque bouchée est une promesse de voyage culinaire.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <Star className="text-primary" size={20} />
              <span>Filet de Bœuf Rossini</span>
            </li>
            <li className="flex items-center gap-3">
              <Star className="text-primary" size={20} />
              <span>Saint-Jacques Rôties au Beurre Blanc</span>
            </li>
            <li className="flex items-center gap-3">
              <Star className="text-primary" size={20} />
              <span>Soufflé au Chocolat Grand Cru</span>
            </li>
          </ul>
          <button className="btn btn-primary btn-wide">Voir la Carte Complète <ArrowRight size={16} /></button>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
           <div className="mockup-window border bg-base-300 border-base-300 shadow-2xl">
              <div className="flex justify-center bg-base-200 h-96 relative overflow-hidden group">
                 <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80" alt="Plat signature" className="object-cover w-full h-full opacity-90 group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
