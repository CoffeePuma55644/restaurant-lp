import React from 'react';
import { motion } from "motion/react";
import { Star, ArrowRight } from "lucide-react";

const dishes = [
  {
    name: "Filet de Bœuf Rossini",
    description: "Tendre filet de bœuf, foie gras poêlé, sauce truffe.",
    image: "https://www.boblechef.com/wp-content/uploads/2013/05/blc-recette-filet-mignon-rossini-1-735x490.jpg"
  },
  {
    name: "Saint-Jacques Rôties",
    description: "Noix de Saint-Jacques fraîches, beurre blanc au citron.",
    image: "https://cache.marieclaire.fr/data/photo/w1200_h630_ci/1pg/recette-saint-jacques-roties-ecrase-pomme-de-terre-bisque.jpg"
  },
  {
    name: "Soufflé au Chocolat",
    description: "Chocolat Grand Cru Valrhona, cœur fondant.",
    image: "https://files.meilleurduchef.com/mdc/photo/recette/tarte-souffle-chocolat-cafe/tarte-souffle-chocolat-cafe-640.jpg"
  }
];

export default function MenuPreview() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-6"
          >
            Découvrez Nos Plats Signature
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg opacity-80 max-w-2xl mx-auto"
          >
            Laissez-vous tenter par notre sélection de plats signatures, créés pour éveiller vos sens. 
            Chaque bouchée est une promesse de voyage culinaire.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {dishes.map((dish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="mockup-window border bg-base-300 border-base-300 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                <div className="bg-base-200 relative h-64 overflow-hidden group">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                </div>
                <div className="p-6 bg-base-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="text-primary fill-primary" size={16} />
                    <Star className="text-primary fill-primary" size={16} />
                    <Star className="text-primary fill-primary" size={16} />
                    <Star className="text-primary fill-primary" size={16} />
                    <Star className="text-primary fill-primary" size={16} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{dish.name}</h3>
                  <p className="opacity-70 text-sm">{dish.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button className="btn btn-primary btn-wide btn-lg">
            Voir la Carte Complète <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
