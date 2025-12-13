import React from 'react';
import { ArrowRight } from "lucide-react";
import SectionHeader from "./ui/SectionHeader";
import DishCard from "./ui/DishCard";
import Button from "./ui/Button";
import { dishes } from "../data/content";

export default function MenuPreview() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-100">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="Découvrez Nos Plats Signature"
          subtitle="Laissez-vous tenter par notre sélection de plats signatures, créés pour éveiller vos sens. Chaque bouchée est une promesse de voyage culinaire."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {dishes.map((dish, index) => (
            <DishCard key={index} {...dish} delay={index * 0.2} />
          ))}
        </div>

        <div className="text-center">
          <Button variant="primary" size="wide" icon={ArrowRight}>
            Voir la Carte Complète
          </Button>
        </div>
      </div>
    </section>
  );
}
