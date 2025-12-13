import React from 'react';
import { motion } from "motion/react";
import SectionHeader from "./ui/SectionHeader";
import GalleryImage from "./ui/GalleryImage";
import { galleryImages } from "../data/content";

export default function Gallery() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-base-200">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          title="Galerie d'Ambiances"
          subtitle="Découvrez l'atmosphère unique de notre restaurant à travers des images captivantes"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[300px] lg:auto-rows-[350px] gap-4">
          {galleryImages.map((item, index) => (
            <GalleryImage key={item.id} {...item} index={index} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
